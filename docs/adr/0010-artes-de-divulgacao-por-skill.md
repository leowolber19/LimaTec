# ADR-0010 — Artes de divulgação geradas por skill, com modelo travado

**Status:** Aceita · **Data:** 2026-12-24

## Contexto
A LimaTec precisa de imagens para WhatsApp e Instagram (datas comemorativas, avisos, serviços) sempre
com a mesma cara. Imagem gerada por IA varia a cada pedido e costuma errar logo e texto.

## Decisão
- Skill `.claude/skills/arte-limatec`: um layout único em HTML/CSS, fotografado em PNG pelo Chrome.
- Cada arte é um JSON em `artes/` (textos + ilustração ou foto). Os PNGs saem em `artes/<nome>/`.
- Cores, logo, fontes e telefone são lidos do código do site, sem cópia.
- Ilustrações são SVG com cinco classes fixas; o gerador recusa cor ou efeito fora do padrão.

## Consequências
- Renomear os tokens do `App.vue`, o SVG do `LogoLimaTec.vue` ou o telefone em `conteudo.ts` exige
  ajustar o `gerar.js` (ele avisa o que não encontrou).
- Telefone alterado só no painel não chega às artes: atualizar também o `conteudo.ts`.
- `artes/` fica fora de `src/` e `public/`, então não pesa no site. Sem dependência npm nova.
