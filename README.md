# NexDojo — Site institucional

Landing page do NexDojo. Separada do sistema (`../nexdojo`), mesma stack: React 19 + TypeScript + Vite + Tailwind v4 + lucide-react + motion.

## Rodar

```bash
npm install
npm run dev      # http://localhost:3008
npm run build    # gera dist/ (site estático)
```

## Onde mexer

- `src/config.ts` — links do sistema, WhatsApp comercial e e-mail de contato.
  Com `WHATSAPP_NUMBER` vazio, o botão flutuante e os botões de WhatsApp não aparecem.
- `src/sections/*` — uma seção por arquivo, na ordem de `src/App.tsx`.
- `src/index.css` — design system (copiado da tela de login do sistema).
- `src/i18n/locales/*.ts` — **todos os textos do site**, um arquivo por idioma (ver abaixo).

## Idiomas

O site está em português (Brasil), inglês e espanhol. Todo texto visível fica em
`src/i18n/locales/<idioma>.ts`; os componentes só leem `t.<seção>.<chave>` via `useI18n()`.

- **Detecção** (`src/i18n/detect.ts`), nesta ordem: `?lang=` na URL (só naquela visita) →
  escolha salva no navegador (`localStorage`, chave `nexdojo-site:idioma`) → idiomas do
  navegador → fuso horário do aparelho (ex.: Buenos Aires → espanhol) → inglês. Nada sai do
  navegador do visitante.
- **Troca**: seletor no topo (computador), no menu (celular) e no rodapé. A escolha fica salva.
- **Marcações nos textos** (`src/i18n/Rich.tsx`): `[[destaque roxo]]`, `**negrito**`,
  `" | "` = quebra de linha só no tablet/PC, `\n` = quebra sempre, `{nome}` = valor do componente.

**Novo idioma:** copie `locales/en.ts` para `locales/<código>.ts`, traduza, e acrescente uma
linha em `LANGUAGES` (`src/i18n/languages.ts`). O `pt-BR.ts` é a referência: o build
(`tsc`) acusa qualquer chave que faltar. Opcional: fusos do país em `TIMEZONE_HINTS`
(`detect.ts`) e o `<link rel="alternate" hreflang>` no `index.html`.

Os prints e clipes do sistema (`public/media`) ficam em português em todos os idiomas, porque
o sistema só tem interface em português.

## Deploy

### Produção

| Campo | Valor |
|---|---|
| Domínio | `nexdojo.com.br` (e `www`) |
| Usuário SSH | `nexdojo` (porta 22022) |
| Diretório | `/home/nexdojo/nexdojo-site` |
| Porta do container | `3011` |
| Docker project name | `nexdojo-site` |
| Proxy | `~/public_html/.htaccess` → `127.0.0.1:3011` |

Não há QAS: testa-se local e publica-se direto. Deploy:

```bash
cd /home/nexdojo/nexdojo-site
git fetch origin && git reset --hard origin/main
docker compose --project-name nexdojo-site down
docker compose --project-name nexdojo-site up -d --build
```

Caminhos que não são arquivos do site (ex.: `/login/<academia>`) são redirecionados
para `https://sistema.nexdojo.com.br` mantendo o caminho (ver `nginx.conf`).

## Prints e clipes do sistema (`capture/`)

A seção "Por dentro do sistema" usa telas reais de uma **academia fictícia** no QAS
("Academia Tatame Nex", dados inventados). Para refazer a mídia:

```bash
cd capture
npm install && npx playwright install chromium   # uma vez
py seed_demo.py          # cria/popula a academia de demo (só se ainda não existir)
node capture.mjs         # prints (out/shots) e clipes (out/clips), em navegador headless
node publish.mjs         # converte (WebP/MP4) e copia para public/media
```

- O login do admin de demonstração fica em `capture/.env`, **fora do git** (o repositório é público).
- A etiqueta "VERSÃO QAS" e o endereço `qas.nexdojo.com.br` são escondidos/trocados só na captura,
  por CSS e script injetados; nada muda no QAS.
- `capture/` não entra no build do site nem na imagem Docker (`.dockerignore`).
