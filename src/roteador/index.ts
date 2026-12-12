import { createRouter, RouteRecordRaw, RouterHistory } from "vue-router";
import Home from '../views/Home/HomeIndex.vue'
import PrivacidadeIndex from '../views/Legal/PrivacidadeIndex.vue'
import TermosIndex from '../views/Legal/TermosIndex.vue'

// titulo/descricao de cada rota: usados na pré-renderização (scripts/prerenderizar.js)
export const rotas: RouteRecordRaw[] = [
    {
        path: '/',
        name: 'home',
        component: Home,
        meta: {
            titulo: 'LimaTec — Elétrica, Automação e Energia Solar em Bonito/MS',
            descricao: 'Eletricista 24h, automação industrial e energia solar em Bonito/MS. +500 obras nos setores industrial, rural, comercial e residencial. Peça seu orçamento.'
        }
    },
    {
        path: '/privacidade',
        name: 'privacidade',
        component: PrivacidadeIndex,
        meta: {
            titulo: 'Política de Privacidade — LimaTec',
            descricao: 'Como a LimaTec, de Bonito/MS, trata os dados de quem visita o site, usa a Área do Cliente ou fala com a equipe pelo WhatsApp.'
        }
    },
    {
        path: '/termos',
        name: 'termos',
        component: TermosIndex,
        meta: {
            titulo: 'Termos de Uso — LimaTec',
            descricao: 'Termos de uso do site, do Simulador Solar e da Área do Cliente da LimaTec, de Bonito/MS.'
        }
    }
]

// o histórico vem de fora: web no navegador, memória na pré-renderização
export default function criarRoteador(historico: RouterHistory) {
    const roteador = createRouter({
        history: historico,
        routes: rotas
    })
    roteador.afterEach((destino) => {
        if (typeof document !== 'undefined' && destino.meta.titulo) {
            document.title = destino.meta.titulo as string
        }
    })
    return roteador
}
