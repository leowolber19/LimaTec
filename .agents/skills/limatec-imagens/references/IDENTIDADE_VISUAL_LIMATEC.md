# Manual Oficial de Identidade Visual & Direção de Arte — LimaTec (`limatecms.com`)

Este manual consolida a identidade visual extraída diretamente do código-fonte do site institucional (`src/App.vue`, `docs/adr/0003-design-system-proprio-css-vars.md`, `src/components/LogoLimaTec.vue`, `HeroPrincipal.vue`, `ChamadaOrcamento.vue`, `FooterPagina.vue`, `src/uteis/conteudo.ts`) e dos arquivos vetoriais oficiais do Google Drive da **LimaTec**.

Toda arte criada para a LimaTec — posts comemorativos (Natal, Ano Novo, Dia do Eletricista, Dia do Cliente), peças comerciais de serviços, fotos de obras entregues, carrosséis educativos, Stories, Status do WhatsApp e banners — **deve seguir rigorosamente este guia**.

---

## 1. Posicionamento e Dados Oficiais da Marca

- **Marca:** `LimaTec` (`L` e `T` maiúsculos, sem espaço)
- **Assinatura / Slogan:** `Elétrica · Automação · Energia Solar`
- **Ponto Forte:** o **know-how em automação industrial e a precisão do diagnóstico**. Vêm primeiro nas peças comerciais e institucionais. Para resumir a empresa, usar "elétrica e automação", e não "elétrica e energia solar"; energia solar é um dos serviços, não o destaque.
- **Trajetória e Autoridade:** Atuando desde **2010** · **Atendimento com hora marcada** *(não usar "+500 obras" nem "24 horas")*
- **4 Setores Atendidos:** Industrial, Rural (agronegócio, silos, fazendas), Comercial e Residencial *(além de Data Centers e Telecomunicações)*
- **6 Frentes de Serviço:**
  1. Orçamento e proposta técnica (visita no local)
  2. Elaboração de projetos (elétricos, fotovoltaicos, prevenção contra incêndio e pânico)
  3. Execução de instalações e montagens elétricas
  4. Automação industrial e residencial (casa inteligente)
  5. Energia solar e usinas fotovoltaicas (economia de até 90% na conta)
  6. Comissionamento, start-up, inspeções, laudos e perícias
- **Contatos Invariantes:**
  - **Telefone / WhatsApp:** `(67) 99987-1739`
  - **Site:** `limatecms.com`
  - **Instagram:** `@limatec_bonito_ms`
  - **Endereço:** `Rua 20 de Setembro, 789 - Rincão Bonito · Bonito/MS`

---

## 2. Paleta Oficial de Cores (Tokens de `src/App.vue` / ADR-0003)

O **Tema Escuro é o padrão oficial da marca** (usar em 90%+ das peças). Ele transmite engenharia moderna, precisão industrial e faz o amarelo elétrico `#FFF212` vibrar com máximo contraste.

### 2.1 Tema Escuro (Padrão Oficial)

| Token | Valor / Hex | Uso Obrigatório nas Artes |
|---|---|---|
| `--cor-fundo` | `#141213` | Fundo principal (carvão quente profundo). Base dominante das composições. |
| `--cor-fundo-2` | `#1B191A` | Fundo secundário, quadros internos e contraste suave de blocos. |
| `--cor-superficie` | `#232021` | Cartões, selos-pílula, chips de métricas e caixas de apoio. |
| `--cor-vidro` | `rgba(20, 18, 19, 0.76)` | Cartões *glassmorphism* (`blur 14px` + borda `rgba(244,243,239,0.14)`) sobre fotos de obras. |
| `--cor-linha` | `#353233` | Bordas finas (`1px`) de cartões, pílulas e divisórias técnicas. |
| `--cor-linha-forte` | `#5A5657` | Bordas de botões contorno e elementos secundários em foco. |
| `--cor-destaque` | `#FFF212` | **Amarelo Elétrico LimaTec:** raio da logo, palavra-chave do título, números (`2010`), pontos indicadores, botões-pílula e faixa de CTA. |
| `--cor-texto` | `#F4F3EF` | Off-white quente para títulos principais e nome `LimaTec`. |
| `--cor-texto-suave` | `#C9C6C1` | Subtítulos, textos de apoio e assinatura `Elétrica · Automação · Energia Solar`. |
| `--cor-texto-apagado` | `#A9A6A1` | Rótulos superiores em caixa alta (eyebrows), legendas menores e metadados. |
| `--cor-botao-texto` | `#141213` | Texto e ícones escuros aplicados **sobre** superfícies amarelas `#FFF212`. |
| `--cor-grade` | `rgba(244, 243, 239, 0.045)` | Malha técnica ortogonal de fundo (`56px × 56px` — `.fundo-grade`), assinatura visual do site. |

### 2.2 Tema Claro (Variação Pontual — máx. 10% das peças)
Reservado apenas para comunicados técnicos estilo prancha clara ou quando solicitado explicitamente:
- Fundo `#F4F3EF` · Fundo secundário `#EAE8E1` · Cards `#FFFFFF` com borda `#D9D6CF`
- Texto principal `#141213` · Texto suave `#3B3839`
- Destaque no título: efeito marca-texto com fundo `#FFF212` (`border-radius: 10px`) e letras `#141213`
- Botão primário: pílula `#141213` com texto `#F4F3EF` · Logo sem contorno branco (`resources/logo.png`).

---

## 3. Tipografia e Linguagem Gráfica

- **Headlines, Números e Nome `LimaTec`:** **`Archivo`** ExtraBold (`weight 700–800`, `font-stretch: 108%–112%`, `letter-spacing: -0.02em`, `line-height: 1.05`). Em posts sociais, usar títulos curtos (2 a 4 linhas), preferencialmente em **CAIXA ALTA** ou *Sentence case* incisivo com ponto final (como no site: *"Solidez e confiança desde 2010."*), destacando **1 termo-chave em `#FFF212`**.
- **Rótulos Superiores (`.rotulo-secao`):** **`Archivo`** Bold (`700`), CAIXA ALTA, `letter-spacing: 0.12em`, cor `#FFF212` ou `#A9A6A1` (ex.: `FELIZ NATAL`, `ENERGIA SOLAR`, `DIAGNÓSTICO PRECISO`).
- **Corpo, Subtítulos e Selos:** **`Instrument Sans`** (`400 / 500 / 600`), limpa, geométrica e altamente legível em telas mobile.
- **Formas-Assinatura do Site:**
  - **Selo-pílula (`.selo-local`):** cápsula `border-radius: 999px` em `#232021` com borda `#353233`, bolinha `#FFF212` (`8–10px`) à esquerda e texto `#C9C6C1`.
  - **Cartões:** cantos arredondados `16px–28px` com borda `1px solid #353233`.
  - **Botões e Faixas CTA:** pílulas `border-radius: 999px` ou faixa inferior `#FFF212` de ponta a ponta com texto `#141213` (inspirada em `ChamadaOrcamento.vue`).
  - **Ícones:** linha limpa `stroke 2px` estilo Lucide (nunca clipart 3D colorido genérico).

---

## 4. Logotipo Oficial (Assets em `../resources/`)

### Anatomia Exata do Símbolo
Hexágono vertical com vértices apontando para cima e para baixo e cantos suavemente arredondados, preenchido em grafite escuro **`#373435`**, cortado diagonalmente por um **raio elétrico amarelo `#FFF212`** afiado (de cima-direita para baixo-esquerda) com dois recortes internos angulares simétricos em `#373435` que formam um losango/núcleo energético amarelo no centro. Proporção ligeiramente vertical (`567 × 620 px`, razão `1 : 1.09`).

### Qual Arquivo Usar em Cada Contexto
- [`../resources/logo-escuro.png`](../resources/logo-escuro.png) e [`../resources/logo-tema-escuro.svg`](../resources/logo-tema-escuro.svg): **Padrão para fundo escuro `#141213`**. Possui o contorno branco `#FEFEFE` oficial ao redor do hexágono grafite `#373435` (exatamente como `LogoLimaTec.vue` renderiza no tema escuro do site).
- [`../resources/logo.png`](../resources/logo.png) e [`../resources/logo.svg`](../resources/logo.svg): **Para fundos claros (`#F4F3EF` / `#FFFFFF`)**. Hexágono `#373435` puro sem contorno externo + raio `#FFF212`.
- [`../resources/logo-fundo-amarelo.svg`](../resources/logo-fundo-amarelo.svg): Símbolo preto vazado para aplicação direta sobre superfícies `#FFF212`.
- [`../resources/logo-branco.svg`](../resources/logo-branco.svg): Variante monocromática clara (`#FEFEFE` + `#FFF212`).
- [`../resources/referencia-identidade.png`](../resources/referencia-identidade.png): **Prancha-âncora completa (`1200×630`)** reunindo fundo `#141213`, grade `56px`, lockup oficial `LimaTec` + `Elétrica · Automação · Energia Solar`, selo-pílula, cards `#232021` e faixa `#FFF212`.

### Proibições Absolutas com a Marca
1. **NUNCA** usar a arte antiga com desenho de plugue/tomada em cima do nome.
2. **NUNCA** trocar o hexágono arredondado por círculo, escudo ou quadrado, nem desenhar um raio "cartoon" simples sem os recortes geométricos internos.
3. **NUNCA** separar `Lima Tec` com espaço ou escrever `LIMATEC` todo em amarelo no lockup do cabeçalho: o padrão do cabeçalho/rodapé do site é **`LimaTec`** em `#F4F3EF` ao lado do símbolo hexagonal.

---

## 5. Diretriz Especial para Datas Comemorativas (Natal, Ano Novo, Dia do Eletricista, etc.)

Em peças comemorativas (ex.: **Feliz Natal**), a imagem **jamais deve parecer um cartão vermelho/verde genérico** desconectado da empresa. Ela precisa celebrar a data **com a assinatura visual da LimaTec**:

1. **Atmosfera Cromática:** manter a base noturna elegante **`#141213`** (com a grade técnica sutil ao fundo) iluminada pelo **amarelo elétrico `#FFF212` combinado a luzes quentes douradas/âmbar de filamento e bokeh festivo**. Detalhes natalinos sutis (pinheiro escuro minimalista, ramos nobres, brilho de estrelas ou ornamentos metálicos grafite/dourados) entram como coadjuvantes sofisticados — nunca fundo vermelho chapado brigando com o `#FFF212`.
2. **Metáfora da Marca (Luz & Energia):** conectar naturalmente a celebração ao universo da LimaTec:
   - *Natal:* árvore de Natal ou estrela formada por **feixes/trilhas luminosas de energia elétrica**, filamentos quentes ou casa/cidade iluminada com aconchego e segurança (*"Que a boa energia ilumine o seu Natal"* / *"A energia que conecta e ilumina grandes momentos"*).
   - *Ano Novo:* horizonte iluminado, nascer do sol sobre painéis solares ou faíscas luminosas limpas em `#FFF212` e `#F4F3EF` (*"Energia renovada para um novo ciclo"*).
   - *Dia do Eletricista / Engenharia / Trabalhador:* fotografia cinematográfica escura com *rim light* `#FFF212` valorizando precisão técnica, segurança e orgulho da profissão.
3. **Tipografia Consistente:** manter `Archivo` ExtraBold na saudação principal (ex.: `FELIZ NATAL!` com `NATAL!` em `#FFF212`), evitando fontes cursivas finas que quebram a identidade industrial da LimaTec.
4. **Assinatura Institucional (sem tom apelativo de venda):** em datas como Natal e Ano Novo, substituir o CTA comercial ("Peça um orçamento") por uma mensagem humana de gratidão aos clientes, parceiros e amigos + assinatura limpa no rodapé (`LimaTec — Elétrica · Automação · Energia Solar` • `Bonito/MS • limatecms.com • @limatec_bonito_ms`). Só incluir `Emergências: (67) 99987-1739` se o objetivo incluir informar atendimento no feriado.

---

## 6. Dimensões, Proporções e Zonas Seguras

| Canal / Formato | Dimensão Final | Proporção | Regra de Produção e Zona Segura |
|---|---|---|---|
| **Feed & Carrossel Instagram** | `1080 × 1350 px` | `4:5` (`0.80`) | Gerar em `3:4` com margem lateral limpa `#141213` e normalizar com `processar-imagem.ps1 -Formato feed`. |
| **Story / Reels / Status WhatsApp** | `1080 × 1920 px` | `9:16` (`0.5625`) | **ZONA SEGURA RÍGIDA:** deixar os **250 px superiores** e os **300 px inferiores** livres de textos, logos e telefones. |
| **Quadrado / Capa de Destaque** | `1080 × 1080 px` | `1:1` (`1.00`) | Para Destaques, centralizar o ícone dentro de um círculo central de **720 px** sem texto. |
| **Banner / Open Graph / Link** | `1200 × 630 px` | `1.91:1` | Composição horizontal em 2 colunas (texto à esquerda, visual à direita), igual ao Hero do site. |

---

## 7. Templates de Prompt-Mestre para `image-generator` (Nano Banana)

Sempre passe os caminhos absolutos de `resources/referencia-identidade.png` e `resources/logo-escuro.png` no prompt do `image-generator` para ancorar o símbolo exato e os tokens cromáticos.

### Template 1 — Datas Comemorativas / Institucional Sazonal (ex.: Feliz Natal — Feed `4:5`)
```text
Create a sophisticated vertical commemorative brand poster (3:4 portrait, keeping clean dark #141213 side margins so it normalizes cleanly to 4:5 1080x1350) in Brazilian Portuguese for LimaTec, strictly matching the brand identity and exact logo in `<CAMINHO_ABSOLUTO>\resources\referencia-identidade.png` and `<CAMINHO_ABSOLUTO>\resources\logo-escuro.png`.

STRICT BRAND IDENTITY:
- Background: Deep warm charcoal #141213 with a very subtle 56px technical engineering grid and warm golden-yellow (#FFF212) ambient radial glow + soft festive warm bokeh lights (NO red background, NO cheesy clipart).
- Top header: Exact LimaTec logo from `logo-escuro.png` (rounded vertical dark graphite #373435 hexagon with subtle crisp #FEFEFE white outline and sharp yellow #FFF212 lightning bolt with internal geometric cutouts) on the top-left next to bold `LimaTec` (#F4F3EF, Archivo ExtraBold style) and subtitle `Elétrica · Automação · Energia Solar` (#C9C6C1); on the top-right, a sleek rounded pill badge (#232021 background, #353233 border, small #FFF212 dot) reading `<TEXTO_SELO_TOPO, ex: BOAS FESTAS • BONITO/MS>`.
- Centerpiece visual: `<DESCRICAO_CENA_COMEMORATIVA_CONECTADA_A_LUZ_E_ENERGIA, ex: an elegant modern minimalist Christmas tree sculpted from glowing golden-yellow #FFF212 light trails, warm filament sparks, and subtle dark metallic architectural lines rising over a refined dark studio surface, symbolizing clean energy, warmth, and celebration>`.
- Typography (100% exact Brazilian Portuguese, zero typos):
  - Bold uppercase headline (Archivo ExtraBold geometric grotesque): `<HEADLINE_COM_PALAVRA_CHAVE_EM_#FFF212, ex: FELIZ NATAL!>`
  - Warm institutional message (#C9C6C1, clean Instrument Sans, 2-3 short lines): `<MENSAGEM_CURTA, ex: Que a energia das boas conquistas ilumine sua casa e sua família. Obrigado pela confiança em nosso trabalho!>`
- Bottom institutional signature bar (clean #232021 rounded card with #353233 border and subtle #FFF212 accent line, OR clean #FFF212 footer strip with #141213 text): `<ASSINATURA_RODAPE, ex: Votos de toda a equipe LimaTec  •  limatecms.com  •  @limatec_bonito_ms>`
```

### Template 2 — Serviço / Solução Comercial (Energia Solar, Automação, Elétrica — Feed `4:5`)
```text
Create a high-impact vertical commercial engineering poster (3:4 portrait, clean #141213 side margins for 4:5 1080x1350 normalization) in Brazilian Portuguese for LimaTec, strictly faithful to `<CAMINHO_ABSOLUTO>\resources\referencia-identidade.png` and `<CAMINHO_ABSOLUTO>\resources\logo-escuro.png`.

STRICT BRAND TOKENS:
- Background: Deep warm charcoal #141213 with subtle 56px engineering square grid and soft radial #FFF212 glow behind the centerpiece.
- Surfaces: #232021 rounded cards/pills with 1px #353233 borders.
- Accent: Electric yellow #FFF212. Text: #F4F3EF and #C9C6C1; #141213 inside yellow banners.
- Top-left: Exact LimaTec logo (`logo-escuro.png`) + `LimaTec` (#F4F3EF) + `Elétrica · Automação · Energia Solar` (#C9C6C1).
- Top-right pill badge (#232021, #353233 border, #FFF212 dot): `<SELO, ex: BONITO · MS — DESDE 2010 ou DIAGNÓSTICO PRECISO>`.

CONTENT (EXACT PORTUGUESE, ZERO TYPOS):
- Headline (Archivo ExtraBold uppercase, 2-3 short lines): `<LINHA 1>` / `<DESTAQUE EM #FFF212>`
- Subtitle (Instrument Sans, #C9C6C1, max 2 lines): `<BENEFICIO_DIRETO>`
- Centerpiece visual: `<FOTO_REALISTA_OU_SHOWCASE_TECNICO_COM_RIM_LIGHT_#FFF212, ex: photovoltaic solar power plant / normative electrical distribution panel / industrial grain silo automation>` with 1 floating dark glassmorphism badge (`rgba(20,18,19,0.78)`, #FFF212 lightning icon badge) showing `<DESTAQUE_TECNICO, ex: Economia de até 90%>`.
- Full-width or pill bottom yellow #FFF212 CTA banner (dark #141213 text): WhatsApp icon + `<CTA, ex: Orçamento no WhatsApp: (67) 99987-1739>` and second line `limatecms.com • @limatec_bonito_ms • Bonito/MS`.
```

### Template 3 — Story / Status do WhatsApp (`9:16` → `1080×1920`)
```text
Create a vertical 9:16 mobile Story / WhatsApp Status graphic in Brazilian Portuguese for LimaTec, strictly faithful to `<CAMINHO_ABSOLUTO>\resources\referencia-identidade.png` and `<CAMINHO_ABSOLUTO>\resources\logo-escuro.png`.

CRITICAL SAFE ZONES: Keep the top 15% (260px) and bottom 18% (320px) strictly clean dark #141213 background with subtle grid and NO text, NO logos, and NO phone numbers so Instagram Story and WhatsApp Status UI overlays never cover anything.

Inside the central safe zone:
- Exact LimaTec logo (`logo-escuro.png`) + `LimaTec` (#F4F3EF) and pill badge `<SELO>`
- ExtraBold headline (#F4F3EF with 1 keyword in #FFF212): `<HEADLINE>`
- Short subtitle (#C9C6C1): `<SUBTITULO>`
- High-impact visual centerpiece: `<VISUAL_CENTRAL>`
- Compact yellow #FFF212 rounded CTA card (#141213 bold text) positioned safely above the bottom margin: `<TEXTO_RODAPE_OU_WHATSAPP: (67) 99987-1739 • limatecms.com>`
```

### Template 4 — Carrossel Educativo / Técnico (`01/05` — Feed `4:5`)
```text
Create slide <N>/<TOTAL> of a technical educational Instagram carousel (3:4 portrait for 4:5 1080x1350 normalization) in Brazilian Portuguese for LimaTec, matching `<CAMINHO_ABSOLUTO>\resources\referencia-identidade.png` and `<CAMINHO_ABSOLUTO>\resources\logo-escuro.png`.
Background #141213 with 56px technical grid. Top-left compact LimaTec logo (`logo-escuro.png`) + `LimaTec`; top-right step indicator `<0N/05>` in bold #FFF212.
Headline in Archivo ExtraBold (#F4F3EF with #FFF212 keyword): `<TITULO_DO_SLIDE>`.
Clean #232021 card (#353233 border, 20px radius) containing concise technical insight `<TEXTO_CURTO>` and clean technical diagram/photo `<ILUSTRACAO>`. Subtle footer `@limatec_bonito_ms • Arraste para o lado ->`.
```
