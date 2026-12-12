<template>
    <section id="perguntas" class="main-perguntas" aria-labelledby="titulo-perguntas">
        <div class="container-site grade-perguntas">
            <div class="titulos-perguntas">
                <span class="rotulo-secao"> Perguntas frequentes </span>
                <h2 id="titulo-perguntas" class="titulo-secao"> Elétrica, automação e energia solar em Bonito/MS. </h2>
            </div>

            <!-- <details>: a resposta fica no HTML mesmo fechada (buscadores e IAs leem) -->
            <div class="lista-perguntas">
                <details class="item-pergunta" v-for="item in perguntas" :key="item.pergunta">
                    <summary>
                        <h3 class="texto-pergunta"> {{ item.pergunta }} </h3>
                        <svg class="sinal-pergunta" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>
                    </summary>
                    <p class="texto-resposta"> {{ item.resposta }} </p>
                </details>
            </div>
        </div>
    </section>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import { conteudoSite, Pergunta } from '@/uteis/conteudo';

export default defineComponent({
    name: 'PerguntasFrequentes',
    computed: {
        perguntas(): Pergunta[] {
            return conteudoSite.perguntas;
        }
    }
});
</script>

<style scoped>

.main-perguntas {
    background: var(--cor-fundo);
    padding: 128px 0;
}

.grade-perguntas {
    display: grid;
    grid-template-columns: minmax(0, 2fr) minmax(0, 3fr);
    align-items: start;
    gap: 56px;
}

.titulos-perguntas {
    display: flex;
    flex-direction: column;
    gap: 14px;
}

.lista-perguntas {
    display: flex;
    flex-direction: column;
    gap: 12px;
    min-width: 0;
}

.item-pergunta {
    background: var(--cor-superficie);
    border: 1px solid var(--cor-linha);
    border-radius: 20px;
}

.item-pergunta summary {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 16px;
    padding: 20px 24px;
    cursor: pointer;
    list-style: none;
    border-radius: 20px;
}

.item-pergunta summary::-webkit-details-marker {
    display: none;
}

.texto-pergunta {
    margin: 0;
    font-size: 18px;
    font-weight: 700;
    line-height: 1.35;
    min-width: 0;
}

.sinal-pergunta {
    flex-shrink: 0;
    color: var(--cor-destaque-texto);
    transition: transform .2s ease;
}

.item-pergunta[open] .sinal-pergunta {
    transform: rotate(180deg);
}

.texto-resposta {
    margin: 0;
    padding: 0 24px 22px;
    color: var(--cor-texto-suave);
    font-size: 16px;
}

@media (max-width: 1024px) {
    .main-perguntas {
        padding: 56px 0;
    }

    .grade-perguntas {
        grid-template-columns: 1fr;
        gap: 28px;
    }
}

@media (max-width: 768px) {
    .item-pergunta summary {
        padding: 16px 18px;
    }

    .texto-pergunta {
        font-size: 16px;
    }

    .texto-resposta {
        padding: 0 18px 18px;
    }
}

</style>
