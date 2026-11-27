<template>
  <section class="pagina-legal container-site">
    <router-link class="voltar-inicio" to="/">← Voltar para a página inicial</router-link>
    <span class="rotulo-secao">LGPD · Lei nº 13.709/2018</span>
    <h1 class="titulo-secao">Política de Privacidade</h1>
    <p class="subtitulo-legal">
      <strong>Controlador:</strong> Istefane Pereira Nunes ME (LimaTec Engenharia) ·
      <strong>CNPJ:</strong> 41.651.141/0001-51 ·
      <strong>Endereço:</strong> Rua 20 de Setembro, 789, Bonito/MS · CEP 79290-000.
    </p>

    <div class="cartao-legal">
      <h2>1. Dados coletados neste site</h2>
      <p>Este site institucional não exige cadastro e não utiliza cookies de rastreamento publicitário. Registramos apenas eventos anônimos de visita e clique em botões (sem identificação pessoal) e armazenamos localmente no seu navegador a preferência de tema (escuro/claro). Na seção de Contato, o mapa incorporado do Google Maps pode utilizar cookies próprios do Google.</p>

      <h2>2. Portal do Cliente (Área Restrita)</h2>
      <p>Na Área do Cliente (<code>painel.limatecms.com.br/cliente</code>), o acesso é protegido por senha criptografada (<code>scrypt</code>) e cookie estritamente necessário de sessão (<code>HttpOnly</code>). Os registros de acesso (IP, data e hora) são mantidos em sigilo por no mínimo 6 meses, conforme o Art. 15 do Marco Civil da Internet (Lei nº 12.965/2014).</p>

      <h2>3. Atendimento via WhatsApp</h2>
      <p>Ao clicar nos botões de orçamento ou contato, você é direcionado ao WhatsApp oficial da LimaTec Engenharia. Os dados compartilhados voluntariamente são utilizados exclusivamente para elaboração de orçamentos, execução de serviços e obrigações legais/fiscais.</p>

      <h2>4. Direitos do titular e Encarregado (DPO)</h2>
      <p>Nos termos do Art. 18 da LGPD, você pode solicitar confirmação, acesso, correção ou eliminação de seus dados pessoais pelo canal oficial do Encarregado (DPO):</p>
      <ul>
        <li><strong>E-mail:</strong> <a href="mailto:vinicius.oliveira.lima@gmail.com">vinicius.oliveira.lima@gmail.com</a></li>
        <li><strong>WhatsApp / Telefone:</strong> (67) 99987-1739</li>
      </ul>
    </div>
  </section>
</template>

<script lang="ts">
import { defineComponent } from 'vue';

export default defineComponent({
  name: 'PrivacidadeIndex'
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
