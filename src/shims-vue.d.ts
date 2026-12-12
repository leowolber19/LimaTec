/* eslint-disable */
declare module '*.vue' {
  import type { DefineComponent } from 'vue'
  const component: DefineComponent<{}, {}, any>
  export default component
}

// conteúdo embutido pela pré-renderização (ver main.ts)
interface Window {
  __CONTEUDO__?: Record<string, unknown>
}
