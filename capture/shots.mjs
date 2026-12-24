// Captura prints do sistema (academia fictícia no QAS) para a landing page.
// Uso: node shots.mjs [explore]   →  saída em capture/out/
import { chromium } from 'playwright';
import { readFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const env = Object.fromEntries(
  readFileSync(join(HERE, '.env'), 'utf8').split(/\r?\n/).filter(Boolean).map((l) => l.split(/=(.*)/s).slice(0, 2)),
);
const BASE = env.DEMO_URL;
const OUT = join(HERE, 'out');
mkdirSync(OUT, { recursive: true });

// Etiqueta amarela "VERSÃO QAS" (AppLayout.tsx) e qualquer outro aviso fixo de ambiente.
const HIDE_QAS_CSS = `div.fixed:has(> .bg-amber-400) { display: none !important; }`;

export async function openSession({ viewport = { width: 1440, height: 900 }, scale = 2, video } = {}) {
  const browser = await chromium.launch({ args: ['--lang=pt-BR'] });
  const context = await browser.newContext({
    viewport,
    deviceScaleFactor: scale,
    locale: 'pt-BR',
    timezoneId: 'America/Sao_Paulo',
    colorScheme: 'dark',
    ...(video ? { recordVideo: { dir: video, size: viewport } } : {}),
  });
  await context.addInitScript((css) => {
    const add = () => {
      const s = document.createElement('style');
      s.textContent = css;
      document.head.appendChild(s);
    };
    if (document.head) add();
    else document.addEventListener('DOMContentLoaded', add);
  }, HIDE_QAS_CSS);
  const page = await context.newPage();

  await page.goto(`${BASE}/login`);
  await page.fill('input[type="email"]', env.DEMO_EMAIL);
  await page.fill('input[type="password"]', env.DEMO_PASSWORD);
  await page.click('button[type="submit"]');
  await page.waitForURL((u) => !u.pathname.startsWith('/login'), { timeout: 30000 });

  // Tema escuro, para combinar com a landing page
  await page.evaluate(() => {
    const raw = localStorage.getItem('nexdojo-ui');
    const v = raw ? JSON.parse(raw) : { state: {}, version: 0 };
    v.state = { ...v.state, theme: 'dark' };
    localStorage.setItem('nexdojo-ui', JSON.stringify(v));
  });
  await page.reload();
  await page.waitForLoadState('networkidle');
  await dismissModals(page);
  return { browser, context, page };
}

// Comunicados não lidos abrem um modal no login: confirma a leitura de todos.
export async function dismissModals(page) {
  for (let i = 0; i < 5; i++) {
    const btn = page.getByRole('button', { name: /Confirmar Leitura/i });
    if (!(await btn.isVisible({ timeout: 1500 }).catch(() => false))) break;
    await btn.click();
    await page.waitForTimeout(600);
  }
}

export async function settle(page, ms = 1200) {
  await page.waitForLoadState('networkidle').catch(() => {});
  await page.waitForTimeout(ms);
}

const ROUTES = [
  ['dashboard', '/'],
  ['alunos', '/students'],
  ['presenca', '/attendance'],
  ['calendario', '/calendar'],
  ['mensalidades', '/relatorios/mensalidades'],
  ['financeiro', '/finances'],
  ['relatorios', '/reports'],
  ['comunicados', '/announcements'],
  ['instrutores', '/instructors'],
  
];

if (process.argv[2] === 'explore') {
  for (const [label, vp] of [['desk', { width: 1440, height: 900 }], ['mob', { width: 390, height: 844 }]]) {
    const { browser, page } = await openSession({ viewport: vp, scale: 1 });
    for (const [name, path] of ROUTES) {
      await page.goto(BASE + path);
      await settle(page);
      await page.screenshot({ path: join(OUT, `explore-${label}-${name}.png`) });
      console.log('ok', label, name);
    }
    await browser.close();
  }
}
