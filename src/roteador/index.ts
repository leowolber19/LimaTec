import { createRouter, createWebHistory, RouteRecordRaw } from "vue-router";
import Home from '../views/Home/HomeIndex.vue'
import PrivacidadeIndex from '../views/Legal/PrivacidadeIndex.vue'
import TermosIndex from '../views/Legal/TermosIndex.vue'

const rotas: RouteRecordRaw[] = [
    {
        path: '/',
        name: 'home',
        component: Home
    },
    {
        path: '/privacidade',
        name: 'privacidade',
        component: PrivacidadeIndex
    },
    {
        path: '/termos',
        name: 'termos',
        component: TermosIndex
    }
]


const roteador = createRouter({
    history: createWebHistory(),
    routes: rotas
})

export default roteador;