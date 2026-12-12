# ADR-0009 — Pré-renderização no build para buscadores e assistentes de IA

**Status:** Aceita · **Data:** 2026-12-12 · Complementa a [ADR-0002](0002-manter-spa-vue3-pagina-unica.md)

## Contexto
O HTML publicado vinha vazio (`<div id="app"></div>`): todo o texto era montado por JavaScript.
O Google executa JavaScript, mas a maioria dos rastreadores de IA (GPTBot, ClaudeBot,
PerplexityBot etc.) não; para eles o site era só título, meta description e JSON-LD.
Além disso, `/privacidade` e `/termos` respondiam 404 em acesso direto.

## Decisão
Manter Vue 3 + Vue CLI, sem servidor de SSR e sem dependência nova, e pré-renderizar no build:

- `npm run build` = build normal + `scripts/prerenderizar.js`.
- O script compila `src/entry-servidor.ts` para Node (`vue.config.js`, variável `PRERENDER`),
  renderiza cada rota de `src/roteador` e grava `dist/index.html`, `privacidade.html` e `termos.html`.
- O conteúdo vem do painel (`/api/publico/conteudo`); se ele não responder, usa o embutido.
  O retrato usado vai em `window.__CONTEUDO__`, para o navegador hidratar sem divergência e
  depois buscar o conteúdo atual como antes.
- `sitemap.xml`, `llms.txt` e o JSON-LD `FAQPage` são gerados no mesmo passo, do mesmo conteúdo.

## Consequências
- Buscadores e IAs leem o texto completo sem executar JavaScript.
- **O que eles leem é o retrato do último deploy.** Mudou texto no painel: publicar de novo
  (`/deploy`) para atualizar buscadores; o visitante vê a mudança na hora, como antes.
- Código que roda na renderização (`data`, `computed`, `created`, template) não pode usar
  `window`, `document` ou `localStorage`; usar `mounted`.
- Rota nova: informar `meta.titulo` e `meta.descricao` no roteador.
- `llms.txt` é uma aposta barata: o Google declara ignorar; não tratar como garantia.
