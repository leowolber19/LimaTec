<template>

  <!-- MENU HORIZONTAL DO SITE -->
  <MenuHorizontal
    TextoWhatsApp="Preciso de um eletricista!"
    :temaEscuro="temaEscuro"
    @alternar-tema="alternarTema" />

  <!-- CONTEUDO DO SITE (HomeIndex.Vue) -->
  <main>
    <router-view></router-view>
  </main>

  <!-- FOOTER DO SITE -->
  <FooterPagina
    LinkLinkedin="https://www.linkedin.com/in/viniciusdeol/"
    LinkFacebook="https://www.facebook.com/limatecbonitoms/"
    LinkInstagram="https://www.instagram.com/limatec_bonito_ms/"
    :Titulo="copyright" />

  <!-- CHAT DO WHATSAPP (flutuante no desktop; no celular abre pela barra fixa) -->
  <WhatsappFlutuante ref="chat" TextoWhatsApp="Preciso de um eletricista!" />

  <!-- BARRA FIXA DE LIGAR/CONVERSAR (SOMENTE CELULAR) -->
  <BarraAcaoMobile @abrir-chat="abrirChat()" />

  <!-- BOTÃO VOLTAR AO TOPO (canto inferior esquerdo, longe do chat) -->
  <BotaoTopo />

</template>

<script lang="ts">
import { defineComponent } from 'vue';
import MenuHorizontal from './components/MenuHorizontal.vue';
import FooterPagina from './components/FooterPagina.vue';
import BarraAcaoMobile from './components/BarraAcaoMobile.vue';
import BotaoTopo from './components/BotaoTopo.vue';
import WhatsappFlutuante from './components/WhatsappFlutuante.vue';
import { limparUrl } from './uteis/navegacao';
import { carregarConteudo, conteudoSite } from './uteis/conteudo';
import { registrarVisita } from './uteis/metricas';

const CHAVE_TEMA = 'limatec-tema';

export default defineComponent({
  name: 'App',
  components: {
    MenuHorizontal,
    FooterPagina,
    BarraAcaoMobile,
    BotaoTopo,
    WhatsappFlutuante
  },
  data() {
    return {
      temaEscuro: true
    };
  },
  computed: {
    copyright(): string {
      return conteudoSite.rodape.copyright;
    }
  },
  created() {
    // na pré-renderização não há navegador: sai com o tema padrão (escuro)
    if (typeof window === 'undefined') return;
    let salvo = null;
    try {
      salvo = localStorage.getItem(CHAVE_TEMA);
    } catch {
      salvo = null;
    }
    this.temaEscuro = salvo ? salvo === 'escuro' : true;
    this.aplicarTema();
  },
  mounted() {
    // busca o conteúdo publicado pelo painel (depois de hidratar, para não divergir do HTML)
    carregarConteudo();
    // tira o #hash e o ?i=1 (anexado pela hospedagem) da barra de endereço
    limparUrl();
    registrarVisita();
  },
  methods: {
    alternarTema() {
      this.temaEscuro = !this.temaEscuro;
      try {
        localStorage.setItem(CHAVE_TEMA, this.temaEscuro ? 'escuro' : 'claro');
      } catch {
        // sem armazenamento disponível, só aplica o tema na sessão
      }
      this.aplicarTema();
    },
    aplicarTema() {
      document.documentElement.setAttribute('data-tema', this.temaEscuro ? 'escuro' : 'claro');
      // barra do navegador no celular acompanha o tema
      document.querySelector('meta[name="theme-color"]')
        ?.setAttribute('content', this.temaEscuro ? '#141213' : '#F4F3EF');
    },
    abrirChat() {
      (this.$refs.chat as InstanceType<typeof WhatsappFlutuante>)?.abrir();
    }
  }
});
</script>

<style>

/* ===== TOKENS DO TEMA (escuro é o padrão) ===== */
:root {
  --cor-fundo: #141213;
  --cor-fundo-2: #1B191A;
  --cor-superficie: #232021;
  --cor-linha: #353233;
  --cor-linha-forte: #5A5657;
  --cor-texto: #F4F3EF;
  --cor-texto-suave: #C9C6C1;
  --cor-texto-apagado: #A9A6A1;
  --cor-destaque: #FFF212;
  --cor-destaque-texto: #FFF212;
  --cor-marcacao: transparent;
  --cor-botao-fundo: #FFF212;
  --cor-botao-texto: #141213;
  --cor-grade: rgba(244, 243, 239, .045);
  --cor-mapa-fundo: #201E1F;
  --cor-balao: #2B2829;
  --cor-menu-vidro: rgba(20, 18, 19, .72);

  /* curvas de movimento (não são cores, valem para os dois temas) */
  --ease-out: cubic-bezier(0.23, 1, 0.32, 1);
  --ease-in-out: cubic-bezier(0.77, 0, 0.175, 1);
}

:root[data-tema='claro'] {
  --cor-fundo: #F4F3EF;
  --cor-fundo-2: #EAE8E1;
  --cor-superficie: #FFFFFF;
  --cor-linha: #D9D6CF;
  --cor-linha-forte: #141213;
  --cor-texto: #141213;
  --cor-texto-suave: #3B3839;
  --cor-texto-apagado: #55524F;
  --cor-destaque-texto: #141213;
  --cor-marcacao: #FFF212;
  --cor-botao-fundo: #141213;
  --cor-botao-texto: #F4F3EF;
  --cor-grade: rgba(20, 18, 19, .05);
  --cor-mapa-fundo: #E7E5DF;
  --cor-balao: #FFFFFF;
  --cor-menu-vidro: rgba(244, 243, 239, .72);
}

/* ===== BASE ===== */
html {
  scroll-behavior: smooth;
  /* trava qualquer rolagem lateral no celular */
  overflow-x: hidden;
}

body {
  margin: 0;
  padding: 0;
  background-color: var(--cor-fundo);
  color: var(--cor-texto);
  font-family: 'Instrument Sans', system-ui, sans-serif;
  font-size: 17px;
  line-height: 1.6;
  word-wrap: break-word;
  overflow-wrap: break-word;
  overflow-x: hidden;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  transition: background-color .3s ease, color .3s ease;
}

h1, h2, h3, h4, h5, h6 {
  font-family: 'Archivo', sans-serif;
  font-weight: 800;
  font-stretch: 110%;
  color: var(--cor-texto);
  letter-spacing: -0.02em;
  /* equilibra as linhas do título (evita palavra órfã) */
  text-wrap: balance;
}

p {
  /* evita última linha com uma palavra só */
  text-wrap: pretty;
}

a {
  text-decoration: none;
  color: inherit;
  /* tirar o clarão cinza ao tocar no celular */
  -webkit-tap-highlight-color: transparent;
}

button {
  font-family: inherit;
  -webkit-tap-highlight-color: transparent;
}

:focus-visible {
  outline: 3px solid var(--cor-destaque-texto);
  outline-offset: 3px;
}

.pular-conteudo {
  position: absolute;
  left: -9999px;
  top: 12px;
  z-index: 100;
  padding: 10px 18px;
  border-radius: 999px;
  background: #FFF212;
  color: #141213;
  font-weight: 700;
}

.pular-conteudo:focus {
  left: 16px;
}

/* ===== UTILITÁRIOS COMPARTILHADOS ===== */
.container-site {
  max-width: 1240px;
  margin: 0 auto;
  padding: 0 32px;
}

.fundo-grade {
  background-image:
    linear-gradient(var(--cor-grade) 1px, transparent 1px),
    linear-gradient(90deg, var(--cor-grade) 1px, transparent 1px);
  background-size: 56px 56px;
}

.rotulo-secao {
  font-family: 'Archivo', sans-serif;
  font-weight: 700;
  font-size: 14px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--cor-texto-apagado);
}

.titulo-secao {
  margin: 0;
  font-size: clamp(32px, 3.4vw, 48px);
  line-height: 1.08;
}

.botao-pilula {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  height: 56px;
  padding: 0 28px;
  border: none;
  border-radius: 999px;
  background: var(--cor-botao-fundo);
  color: var(--cor-botao-texto);
  font-weight: 600;
  font-size: 16px;
  cursor: pointer;
  transition: transform 200ms var(--ease-out), box-shadow 200ms var(--ease-out), background-color .3s ease, color .3s ease;
}

/* hover só em mouse: no celular o toque "gruda" o hover */
@media (hover: hover) and (pointer: fine) {
  .botao-pilula:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 30px rgba(0, 0, 0, .25);
  }
}

/* resposta imediata ao toque/clique */
.botao-pilula:active {
  transform: scale(0.97);
  transition-duration: 100ms;
}

.botao-contorno {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  height: 56px;
  padding: 0 28px;
  border: 1px solid var(--cor-linha-forte);
  border-radius: 999px;
  background: transparent;
  color: var(--cor-texto);
  font-weight: 600;
  font-size: 16px;
  cursor: pointer;
  transition: transform 200ms var(--ease-out), background-color .2s ease, border-color .3s ease, color .3s ease;
}

@media (hover: hover) and (pointer: fine) {
  .botao-contorno:hover {
    background: var(--cor-grade);
  }
}

.botao-contorno:active {
  transform: scale(0.97);
  transition-duration: 100ms;
}

/* Mostra/esconde elementos conforme o tema (ex.: variações do logo) */
:root[data-tema='claro'] .quando-escuro {
  display: none !important;
}

:root:not([data-tema='claro']) .quando-claro {
  display: none !important;
}

@media (max-width: 768px) {
  .container-site {
    padding: 0 20px;
  }
}

/* quem pede menos movimento no sistema: sem rolagem animada nem deslocamentos */
@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }

  *,
  *::before,
  *::after {
    animation-duration: .01ms !important;
    animation-delay: 0s !important;
    animation-iteration-count: 1 !important;
    transition-duration: .01ms !important;
    transition-delay: 0s !important;
  }
}

</style>
