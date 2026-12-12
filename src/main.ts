import { createApp, createSSRApp } from 'vue'
import { createWebHistory } from 'vue-router'
import criarRoteador from './roteador'
import App from './App.vue'
import { aplicarConteudo } from './uteis/conteudo'

// retrato do conteúdo usado na pré-renderização (ADR-0009): aplicado antes de montar,
// para o HTML que já está na tela bater com o que o Vue vai renderizar
if (window.__CONTEUDO__) {
    aplicarConteudo(window.__CONTEUDO__)
}

// com HTML pré-renderizado, hidrata; vazio (npm run serve), monta do zero
const temHtml = document.getElementById('app')?.hasChildNodes()
const app = temHtml ? createSSRApp(App) : createApp(App)
const roteador = criarRoteador(createWebHistory())
app.use(roteador)
roteador.isReady().then(() => app.mount('#app'))
