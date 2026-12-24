// Gera os prints e clipes da landing page a partir da academia fictícia no QAS.
//   node capture.mjs shots   → capture/out/shots/*.png
//   node capture.mjs clips   → capture/out/clips/*.mp4 (+ poster .jpg)
// Depois: node publish.mjs   → converte e copia para public/media do site.
import { chromium } from 'playwright';
import ffmpegPath from 'ffmpeg-static';
import { execFileSync } from 'node:child_process';
import { appendFileSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { randomBytes } from 'node:crypto';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const env = Object.fromEntries(
  readFileSync(join(HERE, '.env'), 'utf8').split(/\r?\n/).filter(Boolean).map((l) => l.split(/=(.*)/s).slice(0, 2)),
);
const BASE = env.DEMO_URL;
const API = BASE + '/api';
const OUT = join(HERE, 'out');

// Etiqueta amarela "VERSÃO QAS" do AppLayout: escondida em toda página.
const HIDE_QAS_CSS = `div.fixed:has(> .bg-amber-400) { display: none !important; }`;

// ── sessão ───────────────────────────────────────────────────────────────────
// Aluna fictícia usada no print do Portal do aluno (conta criada pelo admin de demo).
const STUDENT_EMAIL = env.STUDENT_EMAIL || 'camila.moreira@example.com';

function saveEnv(key, value) {
  env[key] = value;
  const lines = readFileSync(join(HERE, '.env'), 'utf8').split(/\r?\n/).filter((l) => l && !l.startsWith(key + '='));
  writeFileSync(join(HERE, '.env'), [...lines, `${key}=${value}`].join('\n') + '\n');
}

async function login(browser, email = env.DEMO_EMAIL, password = env.DEMO_PASSWORD, envKey = 'DEMO_PASSWORD') {
  const ctx = await browser.newContext({ locale: 'pt-BR' });
  const page = await ctx.newPage();
  await page.goto(`${BASE}/login`);
  await page.fill('input[type="email"]', email);
  await page.fill('input[type="password"]', password);
  await page.click('button[type="submit"]');
  // Senha definida pelo admin: o sistema obriga a trocar no primeiro acesso.
  const newPass = page.getByPlaceholder('Mín. 6 caracteres');
  const forced = await newPass.waitFor({ timeout: 6000 }).then(() => true).catch(() => false);
  if (forced) {
    const pw = 'Demo#' + randomBytes(6).toString('base64url');
    await newPass.fill(pw);
    await page.getByPlaceholder('Repita a senha').fill(pw);
    await page.getByPlaceholder('Repita a senha').press('Enter');
    saveEnv(envKey, pw);
  }
  await page.waitForURL((u) => !u.pathname.startsWith('/login'), { timeout: 30000 });
  await page.evaluate(() => {
    const raw = localStorage.getItem('nexdojo-ui');
    const v = raw ? JSON.parse(raw) : { state: {}, version: 0 };
    v.state = { ...v.state, theme: 'dark' };
    localStorage.setItem('nexdojo-ui', JSON.stringify(v));
  });
  const state = await ctx.storageState();
  const token = await page.evaluate(() => JSON.parse(localStorage.getItem('nexdojo-auth')).state.token);
  await ctx.close();
  return { state, token };
}

async function newPage(browser, session, { viewport, scale = 2, video } = {}) {
  const ctx = await browser.newContext({
    storageState: session.state,
    viewport,
    deviceScaleFactor: scale,
    locale: 'pt-BR',
    timezoneId: 'America/Sao_Paulo',
    colorScheme: 'dark',
    ...(video ? { recordVideo: { dir: video, size: viewport } } : {}),
  });
  await ctx.addInitScript((css) => {
    const add = () => {
      const s = document.createElement('style');
      s.textContent = css;
      document.head.appendChild(s);
    };
    if (document.head) add();
    else document.addEventListener('DOMContentLoaded', add);
    // Endereço do QAS em textos e campos (ex.: link de matrícula do dashboard) → produção
    const swap = () => {
      const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      for (let n; (n = w.nextNode()); ) if (n.nodeValue.includes('qas.nexdojo')) n.nodeValue = n.nodeValue.replaceAll('qas.nexdojo', 'sistema.nexdojo');
      document.querySelectorAll('input').forEach((i) => {
        if (i.value.includes('qas.nexdojo')) i.value = i.value.replaceAll('qas.nexdojo', 'sistema.nexdojo');
      });
    };
    document.addEventListener('DOMContentLoaded', () => {
      new MutationObserver(swap).observe(document.body, { childList: true, subtree: true, characterData: true });
      swap();
    });
  }, HIDE_QAS_CSS);
  return { ctx, page: await ctx.newPage() };
}

async function settle(page, ms = 1200) {
  await page.waitForLoadState('networkidle').catch(() => {});
  await page.waitForTimeout(ms);
}

async function dismissModals(page) {
  for (let i = 0; i < 5; i++) {
    const btn = page.getByRole('button', { name: /Confirmar Leitura/i });
    if (!(await btn.isVisible({ timeout: 1200 }).catch(() => false))) break;
    await btn.click();
    await page.waitForTimeout(500);
  }
}

async function go(page, path) {
  await page.goto(BASE + path);
  await settle(page);
  await dismissModals(page);
  await settle(page, 600);
}

const visibleText = (page, text) => page.locator(`text="${text}" >> visible=true`).first();

// A ficha abre pelo botão "⋮" (title="Editar Ficha") da linha do aluno na tabela.
const openFicha = (page, name) =>
  page.locator('tr', { hasText: name }).locator('button[title="Editar Ficha"]').first().click();

// Rolagem suave em passos pequenos: com saltos grandes a gravação mostra quadros "rasgados".
async function smoothScroll(page, px, ms = 900) {
  const steps = Math.ceil(ms / 16);
  for (let i = 0; i < steps; i++) {
    await page.mouse.wheel(0, px / steps);
    await page.waitForTimeout(16);
  }
}

async function api(token, method, path, body) {
  const r = await fetch(API + path, {
    method,
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
    body: body ? JSON.stringify(body) : undefined,
  });
  return r.status === 204 ? null : r.json();
}

// Apaga a presença de hoje do aluno, para o clipe poder marcá-la de novo.
async function resetToday(token, studentName) {
  const st = (await api(token, 'GET', '/students?limit=1000')).data.find((s) => s.name === studentName);
  const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Sao_Paulo' }).format(new Date());
  const att = await api(token, 'GET', `/attendance?studentId=${st.id}&dateFrom=${today}&dateTo=${today}&limit=50`);
  for (const a of att.data ?? att) await api(token, 'DELETE', `/attendance/${a.id}`);
}

// ── prints ───────────────────────────────────────────────────────────────────
const DESK = { width: 1440, height: 900 };
const MOB = { width: 390, height: 844 };

async function shots(browser, session) {
  const dir = join(OUT, 'shots');
  mkdirSync(dir, { recursive: true });

  const { ctx, page } = await newPage(browser, session, { viewport: DESK, scale: 2 });
  for (const [name, path] of [
    ['dashboard', '/'],
    ['alunos', '/students'],
    ['chamada', '/attendance'],
    ['relatorios', '/reports'],
    ['mensalidades', '/relatorios/mensalidades'],
  ]) {
    await go(page, path);
    await page.screenshot({ path: join(dir, `desk-${name}.png`) });
    console.log('print', name);
  }
  await go(page, '/students');
  await openFicha(page, 'Camila Moreira');
  await settle(page, 1500);
  await page.screenshot({ path: join(dir, 'desk-ficha.png') });
  console.log('print ficha');
  await ctx.close();

  const m = await newPage(browser, session, { viewport: MOB, scale: 3 });
  for (const [name, path] of [['dashboard', '/'], ['chamada', '/attendance'], ['alunos', '/students']]) {
    await go(m.page, path);
    await m.page.screenshot({ path: join(dir, `mob-${name}.png`) });
    console.log('print mob', name);
  }
  await m.ctx.close();
}

// ── portal do aluno (celular) ───────────────────────────────────────────────
async function aluno(browser) {
  const dir = join(OUT, 'shots');
  mkdirSync(dir, { recursive: true });
  const session = await login(browser, STUDENT_EMAIL, env.STUDENT_PASSWORD || 'Demo123456', 'STUDENT_PASSWORD');
  const { ctx, page } = await newPage(browser, session, { viewport: MOB, scale: 3 });
  await go(page, '/');
  await page.screenshot({ path: join(dir, 'aluno-inicio.png') });
  console.log('print aluno');
  await ctx.close();
}

// ── clipes ───────────────────────────────────────────────────────────────────
const CLIP_VP = { width: 1280, height: 800 };

async function record(browser, session, name, fn) {
  const tmp = join(OUT, 'tmp-video');
  rmSync(tmp, { recursive: true, force: true });
  const { ctx, page } = await newPage(browser, session, { viewport: CLIP_VP, scale: 1, video: tmp });
  const t0 = Date.now();
  const start = await fn(page, () => (Date.now() - t0) / 1000);
  await page.waitForTimeout(800);
  await ctx.close();
  const webm = join(tmp, readdirSync(tmp)[0]);
  const dir = join(OUT, 'clips');
  mkdirSync(dir, { recursive: true });
  const mp4 = join(dir, `${name}.mp4`);
  execFileSync(ffmpegPath, ['-y', '-ss', String(start), '-i', webm, '-an', '-c:v', 'libx264', '-pix_fmt', 'yuv420p',
    '-preset', 'slow', '-crf', '24', '-movflags', '+faststart', '-vf', 'fps=30', mp4], { stdio: 'ignore' });
  execFileSync(ffmpegPath, ['-y', '-ss', '0.5', '-i', mp4, '-frames:v', '1', '-q:v', '3', join(dir, `${name}.jpg`)], { stdio: 'ignore' });
  rmSync(tmp, { recursive: true, force: true });
  console.log('clipe', name);
}

async function clips(browser, session) {
  // 1. Marcar presença: busca o aluno pelo nome e ele entra na lista do dia
  const ALUNO = 'Mateus Silva';
  await resetToday(session.token, ALUNO);
  await record(browser, session, 'chamada', async (page, now) => {
    await go(page, '/attendance');
    const start = now();
    await page.waitForTimeout(900);
    await page.getByText('Buscar aluno').click();
    await page.waitForTimeout(700);
    await page.keyboard.type('Mateus', { delay: 140 });
    await page.waitForTimeout(900);
    await visibleText(page, ALUNO).click();
    await page.waitForTimeout(1100);
    await page.getByRole('button', { name: /^Confirmar$/ }).click();
    await page.waitForTimeout(2800);
    return start;
  });

  // 2. Ficha do aluno: lista → busca → ficha → rola
  await record(browser, session, 'ficha', async (page, now) => {
    await go(page, '/students');
    const start = now();
    await page.waitForTimeout(800);
    await page.getByPlaceholder('Buscar...').click();
    await page.keyboard.type('Camila', { delay: 130 });
    await page.waitForTimeout(1000);
    await openFicha(page, 'Camila Moreira');
    await page.waitForTimeout(1800);
    // Sem rolar: dentro do modal o conteúdo passa por trás do cabeçalho e fica estranho no vídeo.
    await page.waitForTimeout(1600);
    return start;
  });

  // 3. Mensalidades: alterna os filtros do relatório (vencidas, próximos 7 dias, todos)
  await record(browser, session, 'mensalidades', async (page, now) => {
    await go(page, '/relatorios/mensalidades');
    const start = now();
    await page.waitForTimeout(1300);
    for (const tab of [/^Vencidas/i, /^Próx\. 7 dias/i, /^Todos/i]) {
      await page.getByRole('button', { name: tab }).first().click();
      await page.waitForTimeout(1500);
    }
    return start;
  });
}

// ── main ─────────────────────────────────────────────────────────────────────
const mode = process.argv[2] ?? 'all';
const browser = await chromium.launch({ args: ['--lang=pt-BR'] });
try {
  if (mode === 'aluno' || mode === 'all') await aluno(browser);
  const session = await login(browser);
  if (mode === 'shots' || mode === 'all') await shots(browser, session);
  if (mode === 'clips' || mode === 'all') await clips(browser, session);
} finally {
  await browser.close();
}
