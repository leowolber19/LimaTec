<template>
    <section id="inicio" class="main-hero fundo-grade">
        <div class="container-site conteudo-hero">
            <div class="coluna-texto">
                <div class="selo-local">
                    <span class="ponto-amarelo"></span>
                    {{ conteudo.hero.selo }}
                </div>
                <h1 class="titulo-hero">
                    {{ conteudo.hero.titulo }} <span class="marcacao">{{ conteudo.hero.tituloDestaque }}</span>
                </h1>
                <p class="subtitulo-hero"> {{ conteudo.hero.subtitulo }} </p>
                <div class="botoes-hero">
                    <button class="botao-pilula" @click="abrirWhatsApp()" :title="TextoWhatsApp">
                        Fazer um orçamento
                        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
                    </button>
                    <a class="botao-contorno" href="#servicos" @click.prevent="rolarPara('servicos')"> Ver serviços </a>
                </div>
                <a class="botao-area-cliente" :href="urlAreaCliente" target="_blank" rel="noopener noreferrer"
                    title="Acessar área restrita para clientes" @click="registrarAcessoCliente()">
                    <span class="icone-area-cliente">
                        <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                            <rect x="4" y="11" width="16" height="10" rx="2"/>
                            <path d="M8 11V7a4 4 0 0 1 8 0v4"/>
                        </svg>
                    </span>
                    <span class="texto-area-cliente">
                        <span class="titulo-area-cliente">Área do cliente</span>
                        <span class="detalhe-area-cliente">Consulte OS, propostas e faturas</span>
                    </span>
                    <svg class="seta-area-cliente" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <path d="M7 17L17 7M9 7h8v8"/>
                    </svg>
                </a>
            </div>

            <!-- CARROSSEL DE OBRAS (avança sozinho; pausa com o mouse em cima) -->
            <div class="coluna-imagem" @mouseenter="pausar()" @mouseleave="retomar()">
                <div class="carrossel">
                    <img v-for="(slide, i) in slides" :key="`${i}-${slide.imagem}`"
                        :src="urlDaImagem(slide.imagem)"
                        :alt="`${slide.titulo} — ${slide.subtitulo} | LimaTec Bonito/MS`"
                        class="imagem-hero"
                        :class="{ 'slide-ativo': i === indice }">
                </div>

                <transition name="troca" mode="out-in">
                    <div class="cartao-flutuante" :key="indice">
                        <div class="icone-cartao">
                            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#141213" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 2L4.5 13h5L10 22l8.5-11h-5z"/></svg>
                        </div>
                        <div class="texto-cartao">
                            <span class="titulo-cartao"> {{ slideAtual.titulo }} </span>
                            <span class="subtitulo-cartao"> {{ slideAtual.subtitulo }} </span>
                        </div>
                    </div>
                </transition>

                <div class="pontos-carrossel">
                    <button v-for="(slide, i) in slides" :key="`ponto-${slide.imagem}`"
                        class="ponto"
                        :class="{ 'ponto-ativo': i === indice }"
                        @click="irParaSlide(i)"
                        :aria-label="`Ver foto ${i + 1}: ${slide.titulo}`"></button>
                </div>
            </div>
        </div>
    </section>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import { abreWhatsApp, URL_AREA_CLIENTE, registrarCliqueAreaCliente } from '@/uteis/contato';
import { rolarPara } from '@/uteis/navegacao';
import { conteudoSite, urlDaImagem, Slide } from '@/uteis/conteudo';

const INTERVALO_MS = 3500;

export default defineComponent({
    name: 'HeroPrincipal',
    props: {
        TextoWhatsApp: {
            type: String,
            default: ""
        }
    },
    data() {
        return {
            indice: 0,
            temporizador: 0,
            conteudo: conteudoSite
        };
    },
    computed: {
        urlAreaCliente(): string {
            return URL_AREA_CLIENTE;
        },
        slides(): Slide[] {
            return this.conteudo.hero.slides;
        },
        slideAtual(): Slide {
            return this.slides[this.indice % this.slides.length] ?? this.slides[0];
        }
    },
    mounted() {
        this.retomar();
    },
    beforeUnmount() {
        this.pausar();
    },
    methods: {
        abrirWhatsApp() {
            abreWhatsApp(this.TextoWhatsApp, 'Orçamento (topo)');
        },
        registrarAcessoCliente() {
            registrarCliqueAreaCliente('Hero');
        },
        rolarPara,
        urlDaImagem,
        avancar() {
            this.indice = (this.indice + 1) % Math.max(this.slides.length, 1);
        },
        irParaSlide(i: number) {
            this.indice = i;
            this.pausar();
            this.retomar();
        },
        pausar() {
            if (this.temporizador) {
                window.clearInterval(this.temporizador);
                this.temporizador = 0;
            }
        },
        retomar() {
            if (!this.temporizador) {
                this.temporizador = window.setInterval(this.avancar, INTERVALO_MS);
            }
        }
    }
});
</script>

<style scoped>

.main-hero {
    background-color: var(--cor-fundo);
    padding-top: 84px;
    overflow: hidden;
}

.conteudo-hero {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 56px;
    padding-top: 36px;
    padding-bottom: 64px;
}

.coluna-texto {
    flex: 1 1 460px;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 20px;
    align-items: flex-start;
}

.selo-local {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    padding: 7px 15px;
    border: 1px solid var(--cor-linha);
    border-radius: 999px;
    font-size: 14px;
    font-weight: 500;
    color: var(--cor-texto-suave);
    background: var(--cor-superficie);
}

.ponto-amarelo {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: #FFF212;
    border: 1px solid var(--cor-destaque-texto);
    display: inline-block;
}

.titulo-hero {
    margin: 0;
    font-size: clamp(40px, 4.7vw, 68px);
    line-height: 1.05;
    letter-spacing: -0.025em;
}

.marcacao {
    color: var(--cor-destaque-texto);
    background: var(--cor-marcacao);
    border-radius: 10px;
    padding: 0 0.1em;
    margin: 0 -0.1em;
    -webkit-box-decoration-break: clone;
    box-decoration-break: clone;
}

.subtitulo-hero {
    margin: 0;
    font-size: 18px;
    line-height: 1.55;
    color: var(--cor-texto-suave);
    max-width: 500px;
}

.botoes-hero {
    display: flex;
    flex-wrap: wrap;
    gap: 14px;
    padding-top: 4px;
}

.botao-area-cliente {
    display: inline-flex;
    align-items: center;
    gap: 12px;
    padding: 8px 18px 8px 8px;
    border: 1px solid var(--cor-linha);
    border-radius: 999px;
    background: var(--cor-superficie);
    color: var(--cor-texto);
    transition: border-color 200ms var(--ease-out), transform 200ms var(--ease-out), box-shadow 200ms var(--ease-out), background-color .3s ease;
}

@media (hover: hover) and (pointer: fine) {
    .botao-area-cliente:hover {
        border-color: var(--cor-destaque-texto);
        transform: translateY(-2px);
        box-shadow: 0 10px 26px rgba(0, 0, 0, .18);
    }
}

.botao-area-cliente:active {
    transform: scale(0.97);
    transition-duration: 100ms;
}

.icone-area-cliente {
    flex-shrink: 0;
    width: 34px;
    height: 34px;
    border-radius: 50%;
    background: #FFF212;
    color: #141213;
    display: inline-flex;
    align-items: center;
    justify-content: center;
}

.texto-area-cliente {
    display: flex;
    flex-direction: column;
    line-height: 1.25;
    min-width: 0;
}

.titulo-area-cliente {
    font-weight: 600;
    font-size: 14px;
    color: var(--cor-texto);
}

.detalhe-area-cliente {
    font-size: 12.5px;
    color: var(--cor-texto-apagado);
}

.seta-area-cliente {
    flex-shrink: 0;
    margin-left: 4px;
    color: var(--cor-destaque-texto);
    transition: transform 200ms var(--ease-out);
}

@media (hover: hover) and (pointer: fine) {
    .botao-area-cliente:hover .seta-area-cliente {
        transform: translate(2px, -2px);
    }
}

.coluna-imagem {
    flex: 1 1 440px;
    min-width: 0;
    position: relative;
    min-height: 460px;
}

.carrossel {
    position: relative;
    width: 100%;
    height: 460px;
    border-radius: 24px;
    overflow: hidden;
    border: 1px solid var(--cor-linha);
    box-shadow: 0 24px 60px rgba(0, 0, 0, .35);
    /* fundo sólido: evita vazamento durante o crossfade das fotos */
    background: var(--cor-fundo-2);
}

.carrossel::after {
    content: '';
    position: absolute;
    inset: auto 0 0 0;
    height: 42%;
    background: linear-gradient(to top, rgba(20, 18, 19, .78) 0%, rgba(20, 18, 19, .28) 55%, transparent 100%);
    pointer-events: none;
    z-index: 1;
}

.imagem-hero {
    position: absolute;
    inset: 0;
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: 50% 60%;
    opacity: 0;
    transition: opacity .9s ease;
}

.slide-ativo {
    opacity: 1;
}

.cartao-flutuante {
    position: absolute;
    left: 18px;
    bottom: 18px;
    z-index: 2;
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 12px 16px;
    background: rgba(20, 18, 19, .76);
    -webkit-backdrop-filter: blur(14px);
    backdrop-filter: blur(14px);
    border: 1px solid rgba(244, 243, 239, .14);
    color: #F4F3EF;
    border-radius: 16px;
    box-shadow: 0 12px 32px rgba(0, 0, 0, .35);
}

.icone-cartao {
    flex-shrink: 0;
    width: 40px;
    height: 40px;
    border-radius: 11px;
    background: #FFF212;
    display: flex;
    align-items: center;
    justify-content: center;
}

.texto-cartao {
    display: flex;
    flex-direction: column;
    line-height: 1.3;
}

.titulo-cartao {
    font-weight: 600;
    font-size: 15px;
    color: #F4F3EF;
}

.subtitulo-cartao {
    font-size: 13px;
    color: #C9C6C1;
}

/* troca suave do cartão junto com o slide */
.troca-enter-active {
    transition: opacity 260ms var(--ease-out), transform 260ms var(--ease-out);
}

/* saída mais rápida que a entrada: o sistema responde, o usuário decide */
.troca-leave-active {
    transition: opacity 160ms var(--ease-out), transform 160ms var(--ease-out);
}

.troca-enter-from,
.troca-leave-to {
    opacity: 0;
    transform: translateY(8px);
}

.pontos-carrossel {
    position: absolute;
    right: 20px;
    bottom: 26px;
    z-index: 2;
    display: flex;
    gap: 8px;
}

.ponto {
    width: 9px;
    height: 9px;
    border: none;
    border-radius: 50%;
    background: rgba(244, 243, 239, .5);
    cursor: pointer;
    padding: 0;
    transition: background-color .25s ease, width .25s ease;
}

.ponto-ativo {
    width: 26px;
    border-radius: 999px;
    background: #FFF212;
}

@media (max-width: 1024px) {
    .main-hero {
        padding-top: 68px;
    }

    .conteudo-hero {
        padding-top: 36px;
        padding-bottom: 48px;
        gap: 32px;
    }

    .titulo-hero {
        font-size: 42px;
    }

    .subtitulo-hero {
        font-size: 17px;
    }

    .coluna-imagem {
        min-height: 0;
    }

    .carrossel {
        height: 280px;
        border-radius: 22px;
    }

    .cartao-flutuante {
        left: 12px;
        bottom: 12px;
        padding: 10px 12px;
    }

    .icone-cartao {
        width: 34px;
        height: 34px;
        border-radius: 9px;
    }

    .titulo-cartao {
        font-size: 13.5px;
    }

    .subtitulo-cartao {
        font-size: 11.5px;
    }

    .pontos-carrossel {
        right: 14px;
        bottom: 18px;
    }

    .botoes-hero {
        width: 100%;
    }

    .botoes-hero .botao-pilula,
    .botoes-hero .botao-contorno {
        width: 100%;
    }

    .botao-area-cliente {
        width: 100%;
        box-sizing: border-box;
        border-radius: 18px;
        padding: 12px 16px;
    }

    .seta-area-cliente {
        margin-left: auto;
    }
}

</style>
