<template>
    <a class="container-servico" :href="linkWhatsApp(TextoWhatsApp)" target="_blank" rel="noopener noreferrer"
        @click="registrarClique('Serviços')">
        <div class="moldura-imagem">
            <img :src="require(`../assets/${Imagem}`)" alt="" aria-hidden="true" class="imagem-servico" loading="lazy">
        </div>
        <div class="conteudo-servico">
            <span class="numero-servico"> {{ Numero }} </span>
            <h3 class="paragrafo-titulo"> {{ Titulo }} </h3>
            <p class="paragrafo-texto"> {{ Texto }} </p>
        </div>
    </a>
</template>

<script lang="ts">
  import { defineComponent } from 'vue';
  import { linkWhatsApp } from '@/uteis/contato';
  import { registrarClique } from '@/uteis/metricas';

  export default defineComponent({
    name: 'CaixaServico',
    props: {
        Numero: {
            type: String,
            default: ""
        },
        Titulo: {
            type: String,
            default: ""
        },
        Texto: {
            type: String,
            default: ""
        },
        Imagem: {
            type: String,
            default: ""
        },
        TextoWhatsApp: {
            type: String,
            default: ""
        }
    },
    methods: {
        linkWhatsApp,
        registrarClique
    }
  });
</script>

<style scoped>

.container-servico {
    display: flex;
    flex-direction: column;
    background: var(--cor-superficie);
    border: 1px solid var(--cor-linha);
    border-radius: 20px;
    overflow: hidden;
    cursor: pointer;
    transition: transform 240ms var(--ease-out), border-color 240ms var(--ease-out);
}

@media (hover: hover) and (pointer: fine) {
    .container-servico:hover {
        transform: translateY(-5px);
        border-color: var(--cor-destaque-texto);
    }
}

.container-servico:active {
    transform: scale(0.985);
    transition-duration: 120ms;
}

.moldura-imagem {
    height: 200px;
    overflow: hidden;
    background: #1A1819;
}

.imagem-servico {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 500ms var(--ease-out);
}

@media (hover: hover) and (pointer: fine) {
    .container-servico:hover .imagem-servico {
        transform: scale(1.05);
    }
}

.conteudo-servico {
    display: flex;
    flex-direction: column;
    gap: 10px;
    padding: 24px 24px 22px;
    flex-grow: 1;
}

.numero-servico {
    font-family: 'Archivo', sans-serif;
    font-weight: 700;
    font-size: 14px;
    color: var(--cor-destaque-texto);
}

.paragrafo-titulo {
    margin: 0;
    font-size: 22px;
    line-height: 1.2;
    font-weight: 700;
}

.paragrafo-texto {
    margin: 0;
    font-size: 15px;
    line-height: 1.6;
    color: var(--cor-texto-suave);
    flex-grow: 1;
}

</style>
