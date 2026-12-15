# Portfolio

Portfolio de Marcelo Wesley, UX/UI Designer e Design Engineer.

## Stack

- Angular 21 (standalone, zoneless, signals)
- Tailwind CSS 4
- Pré-renderização estática (SSG): `outputMode: "static"`, todas as rotas viram HTML na build
- Deploy na Vercel

## Comandos

| Comando | O que faz |
|---|---|
| `npm start` | Servidor de desenvolvimento em `http://localhost:4200` |
| `npm run build` | Build de produção em `dist/portfolio/browser` |
| `npx ng test --watch=false` | Testes unitários (Vitest) |

## Deploy

A Vercel lê o `vercel.json`: roda `npm run build` e publica `dist/portfolio/browser`. Qualquer hospedagem estática (Netlify, Cloudflare Pages, GitHub Pages) serve a mesma pasta.
