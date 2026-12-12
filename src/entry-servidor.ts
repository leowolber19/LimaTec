// Entrada usada SÓ no build (scripts/prerenderizar.js), nunca no navegador (ADR-0009)
import { createSSRApp } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { createMemoryHistory } from 'vue-router'
import criarRoteador, { rotas } from './roteador'
import App from './App.vue'
import { aplicarConteudo, conteudoSite } from './uteis/conteudo'

export { aplicarConteudo, conteudoSite, rotas }

export async function renderizar(caminho: string): Promise<string> {
    const app = createSSRApp(App)
    const roteador = criarRoteador(createMemoryHistory())
    app.use(roteador)
    await roteador.push(caminho)
    await roteador.isReady()
    return renderToString(app)
}
