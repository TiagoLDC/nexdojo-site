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
