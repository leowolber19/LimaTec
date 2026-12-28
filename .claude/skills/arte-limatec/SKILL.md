---
name: arte-limatec
description: Cria imagens da LimaTec (datas comemorativas, avisos, promoções e divulgação de serviços) para WhatsApp e Instagram, sempre no mesmo padrão visual da marca. Use quando pedirem arte, post, status, story, banner, card, cartão ou "imagem de Natal / Ano Novo / Dia do Eletricista" da LimaTec.
---

# Artes da LimaTec

O layout é fixo e o gerador o aplica sozinho. Para cada arte você só decide **o texto** e **a ilustração**.
Cores, logo e telefone são lidos do código do site; não os copie para cá.
Se for escolher tema, texto ou ilustração, leia antes [identidade.md](identidade.md).

## Passo a passo

1. Defina a ideia: qual objeto do ofício (painel solar, disjuntor, cabo, tomada, quadro, lâmpada, medidor)
   conta essa data ou esse serviço? A arte de Natal é uma árvore feita de painéis solares.
2. Veja se já existe um motivo que sirva em `motivos/`. Se não, crie um (regras abaixo).
3. Escreva `artes/<nome>.json`:

   ```json
   {
     "rotulo": "Natal 2026",
     "titulo": "Feliz Natal,",
     "destaque": "cheio de energia.",
     "texto": "Uma frase curta de apoio.",
     "motivo": "natal",
     "formatos": ["status", "feed", "quadrado"]
   }
   ```

   Para usar foto no lugar da ilustração, troque `motivo` por `"foto": "public/conteudo/usina.jpg"`.
   `formatos` é opcional (padrão: os três).
4. Gere, a partir da raiz do repositório: `node .claude/skills/arte-limatec/gerar.js artes/<nome>.json`
5. **Abra cada PNG** de `artes/<nome>/` com Read e confira: ilustração reconhecível, nada cortado
   ou encostado, português correto. Corrija e gere de novo antes de entregar.
6. Entregue os PNGs e aguarde a validação. Não publique nem envie nada por conta própria.

| Formato | Tamanho | Uso |
|---|---|---|
| `status` | 1080×1920 | Status do WhatsApp, story do Instagram |
| `feed` | 1080×1350 | Post do Instagram, imagem na conversa |
| `quadrado` | 1080×1080 | Grupos e listas de transmissão |

## Texto

- `titulo` + `destaque`: até umas 6 palavras no total. O destaque sai em amarelo e termina com ponto final.
- `texto`: uma ou duas frases, até ~110 caracteres. `rotulo`: 1 a 3 palavras.
- Tom direto e seguro, de quem entende do ofício. Sem emoji, sem "!!!".
- Data comemorativa é mensagem, não venda: não ponha oferta nem "peça seu orçamento".
- Arte institucional ou de divulgação sem tema definido: parta do ponto forte da empresa, o know-how em
  automação industrial (painel de comando, CLP, inversor, motor), e não de energia solar.
- Tom de especialista: técnico, curto e seguro. Não escreva "know-how" na arte nem frase com cara de oficina
  ("achamos a causa antes de trocar a peça" foi recusada).
- Não use "+500 obras" nem "24 horas", mesmo que o site ainda mostre: o foco é know-how e diagnóstico
  preciso, e o atendimento é com hora marcada.
- Use só fatos que o site afirma (`src/uteis/conteudo.ts`). Preço, desconto, prazo e horário especial
  só quando o usuário informar.

## Motivos (ilustrações)

Arquivo `motivos/<nome>.svg`, com `viewBox="0 0 960 720"` e só estas classes:

| Classe | Uso |
|---|---|
| `traco` | contorno claro principal |
| `fino` | detalhe claro secundário |
| `corpo` | contorno claro com preenchimento grafite, cobre o que está atrás |
| `energia` | contorno amarelo |
| `luz` | preenchimento amarelo |

- O amarelo marca **onde há energia** (luz, raio, sol, cabo ligado). O resto é traço claro.
- Ligue a cena a uma linha de chão em `y=680`, de `x=-600` a `x=1560`, para atravessar a imagem toda.
- Mantenha o desenho entre `x=60` e `x=900`.
- Não redesenhe nem decore o logo (nada de gorro de Papai Noel nele).

O gerador recusa cor, estilo, gradiente, filtro, texto ou imagem dentro do motivo, texto que não cabe
e fonte que não carregou. Se ele recusar, corrija a arte e não o gerador.
Mudança no modelo (`modelo.css`, `gerar.js`) afeta todas as artes: só com pedido do usuário.
