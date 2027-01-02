# Portfolio

Portfolio de Marcelo Wesley, Design Engineer e UX/UI Designer.

## Stack

- Angular 21 (standalone, zoneless, signals)
- Tailwind CSS 4
- Pré-renderização estática (SSG): `outputMode: "static"`, todas as rotas viram HTML na build
- Deploy na Vercel
- Português na raiz e inglês em `/en/`, com a tradução nativa do Angular (`@angular/localize`)

## Comandos

| Comando                     | O que faz                                                    |
| --------------------------- | ------------------------------------------------------------ |
| `npm start`                 | Servidor de desenvolvimento em `http://localhost:4200`       |
| `npm run start:en`          | O mesmo servidor, em inglês (ele só serve um idioma por vez) |
| `npm run build`             | Build de produção em `dist/portfolio/browser`                |
| `npx ng test --watch=false` | Testes unitários (Vitest)                                    |

## Idiomas e tema

Os textos ficam em português no código, marcados com `i18n` (templates) ou `$localize` (componentes), e a tradução fica em `src/locale/messages.en.xlf`. A build falha se um texto não tiver tradução. Depois de mudar um texto:

1. Rode `npm run extract-i18n`, que gera `src/locale/messages.xlf` com todos os textos.
2. Copie a entrada nova ou alterada para `messages.en.xlf` e escreva o `<target>` em inglês.

O script do `src/index.html` escolhe o idioma e o tema antes de a página aparecer: vale a escolha salva nos botões e, sem ela, o idioma do navegador e o tema do sistema. Links `/en/` sempre abrem em inglês.

## Deploy

A Vercel lê o `vercel.json`: roda `npm run build` e publica `dist/portfolio/browser`. Qualquer hospedagem estática (Netlify, Cloudflare Pages, GitHub Pages) serve a mesma pasta.
