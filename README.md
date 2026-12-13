# Fonseca Camargo Arquitetos

Site institucional e portfólio editorial de **Fonseca Camargo Arquitetos** (*Wiltton Fonseca* & *Carleane Camargo Fonseca*).

## Tecnologias

- React 19 + TypeScript
- Vite 8
- Tailwind CSS v4
- Motion (`motion/react`)
- Lucide Icons

## Rodando localmente

```bash
npm install
npm run dev
```

O servidor local será iniciado em `http://localhost:3000`.

## Build de produção

```bash
npm run lint
npm run build
```

Os arquivos finais serão gerados na pasta `dist/`.

## Deploy no GitHub + Netlify

1. Suba o conteúdo deste projeto para um repositório no GitHub (sem `node_modules/` e `dist/`, já ignorados no `.gitignore`).
2. No Netlify, conecte o repositório do GitHub.
3. O arquivo `netlify.toml` já configura automaticamente:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
   - **Node version:** `22`
   - **SPA redirect:** `/* -> /index.html (200)`
4. Nenhuma variável de ambiente ou banco de dados externo é necessária.
