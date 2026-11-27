<template>
  <section class="pagina-legal container-site">
    <router-link class="voltar-inicio" to="/">← Voltar para a página inicial</router-link>
    <span class="rotulo-secao">Marco Civil · CDC</span>
    <h1 class="titulo-secao">Termos de Uso</h1>
    <p class="subtitulo-legal">
      <strong>Empresa:</strong> Istefane Pereira Nunes ME (LimaTec Engenharia) ·
      <strong>CNPJ:</strong> 41.651.141/0001-51 ·
      <strong>Endereço:</strong> Rua 20 de Setembro, 789, Bonito/MS · CEP 79290-000.
    </p>

    <div class="cartao-legal">
      <h2>1. Finalidade do site e Simulador Solar</h2>
      <p>Este site apresenta os serviços de engenharia elétrica, automação e energia solar da LimaTec. Os valores exibidos no Simulador Solar têm caráter meramente estimativo e não constituem proposta comercial vinculante, dependendo de vistoria técnica e dimensionamento específico.</p>

      <h2>2. Área Restrita do Cliente</h2>
      <p>O acesso ao Portal do Cliente é pessoal, intransferível e protegido por senha. A aprovação online de orçamentos registra data, hora, nome do responsável e endereço IP como aceite digital.</p>

      <h2>3. Direito de Arrependimento e Suporte (CDC)</h2>
      <p>Nos casos aplicáveis ao Código de Defesa do Consumidor (Art. 49) para contratações à distância, o cliente dispõe de até 7 dias corridos para solicitar cancelamento ou esclarecimentos pelos canais oficiais: <a href="mailto:vinicius.oliveira.lima@gmail.com">vinicius.oliveira.lima@gmail.com</a> ou WhatsApp (67) 99987-1739.</p>

      <h2>4. Foro</h2>
      <p>Fica eleito o foro da Comarca de Bonito/MS para dirimir quaisquer questões oriundas destes Termos.</p>
    </div>
  </section>
</template>

<script lang="ts">
import { defineComponent } from 'vue';

export default defineComponent({
  name: 'TermosIndex'
});
</script>

<style scoped>
.pagina-legal {
  padding: 120px 32px 84px;
  max-width: 880px;
}
.voltar-inicio {
  display: inline-block;
  margin-bottom: 18px;
  font-weight: 600;
  color: var(--cor-destaque-texto);
}
.subtitulo-legal {
  color: var(--cor-texto-suave);
  margin: 12px 0 24px;
}
.cartao-legal {
  background: var(--cor-superficie);
  border: 1px solid var(--cor-linha);
  border-radius: 20px;
  padding: 28px;
}
.cartao-legal h2 {
  font-size: 20px;
  margin: 24px 0 8px;
  color: var(--cor-destaque-texto);
}
.cartao-legal h2:first-child {
  margin-top: 0;
}
.cartao-legal a {
  color: var(--cor-destaque-texto);
  text-decoration: underline;
}
</style>
