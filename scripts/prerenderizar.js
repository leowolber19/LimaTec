// Pré-renderização (ADR-0009): roda depois do build e grava em dist/ o HTML já com
// os textos, para buscadores e IAs que não executam JavaScript. Gera também
// sitemap.xml e llms.txt a partir do mesmo conteúdo.
const { spawnSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const RAIZ = path.resolve(__dirname, '..');
const DIST = path.join(RAIZ, 'dist');
const TEMP = path.join(RAIZ, '.prerender');
const SITE = 'https://limatecms.com';
const URL_CONTEUDO = 'https://app.limatecms.com/api/publico/conteudo';

function compilarBundleServidor() {
    const cli = require.resolve('@vue/cli-service/bin/vue-cli-service.js');
    const resultado = spawnSync(process.execPath, [cli, 'build', '--dest', TEMP], {
        cwd: RAIZ,
        env: { ...process.env, PRERENDER: '1' },
        stdio: ['ignore', 'ignore', 'inherit']
    });
    if (resultado.status !== 0) throw new Error('falhou o build auxiliar da pré-renderização');
}

// mesmo conteúdo que o navegador busca; se o painel não responder, fica o embutido
async function buscarConteudoPublicado() {
    try {
        const resposta = await fetch(URL_CONTEUDO, { signal: AbortSignal.timeout(10000) });
        if (!resposta.ok) throw new Error(`HTTP ${resposta.status}`);
        const { conteudo } = await resposta.json();
        return conteudo && typeof conteudo === 'object' ? conteudo : null;
    } catch (erro) {
        console.warn(`AVISO: painel indisponível (${erro.message}); pré-renderizando com o conteúdo embutido.`);
        return null;
    }
}

const escapar = (texto) => String(texto)
    .replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// JSON dentro de <script>: "<" escapado para um texto do painel nunca fechar a tag
const jsonSeguro = (dados) => JSON.stringify(dados).replace(/</g, '\\u003c');

// troca obrigatória: se o index.html mudar e o trecho sumir, o build falha em vez de publicar errado
function trocar(html, padrao, novo) {
    if (!padrao.test(html)) throw new Error(`trecho não encontrado no index.html: ${padrao}`);
    return html.replace(padrao, novo);
}

function montarPagina(modelo, rota, corpo, conteudo) {
    const { titulo, descricao } = rota.meta;
    const url = SITE + rota.path;
    let html = trocar(modelo, /<div id="app"><\/div>/,
        () => `<div id="app">${corpo}</div>${conteudo ? `<script>window.__CONTEUDO__=${jsonSeguro(conteudo)}</script>` : ''}`);

    if (rota.path === '/') {
        // perguntas como dados estruturados, sempre iguais às visíveis na página
        const perguntas = {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: rota.perguntas.map((p) => ({
                '@type': 'Question',
                name: p.pergunta,
                acceptedAnswer: { '@type': 'Answer', text: p.resposta }
            }))
        };
        return trocar(html, /<\/head>/, () => `<script type="application/ld+json">${jsonSeguro(perguntas)}</script></head>`);
    }

    html = trocar(html, /<title>[^<]*<\/title>/, () => `<title>${escapar(titulo)}</title>`);
    html = trocar(html, /(<meta name="description" content=")[^"]*"/, (_, inicio) => `${inicio}${escapar(descricao)}"`);
    html = trocar(html, /(<link rel="canonical" href=")[^"]*"/, (_, inicio) => `${inicio}${url}"`);
    html = trocar(html, /(<meta property="og:url" content=")[^"]*"/, (_, inicio) => `${inicio}${url}"`);
    html = trocar(html, /(<meta property="og:title" content=")[^"]*"/, (_, inicio) => `${inicio}${escapar(titulo)}"`);
    html = trocar(html, /(<meta property="og:description" content=")[^"]*"/, (_, inicio) => `${inicio}${escapar(descricao)}"`);
    html = trocar(html, /(<meta name="twitter:title" content=")[^"]*"/, (_, inicio) => `${inicio}${escapar(titulo)}"`);
    return trocar(html, /(<meta name="twitter:description" content=")[^"]*"/, (_, inicio) => `${inicio}${escapar(descricao)}"`);
}

function gerarSitemap(rotas) {
    const hoje = new Date().toISOString().slice(0, 10);
    const itens = rotas.map((r) => `  <url>\n    <loc>${SITE}${r.path}</loc>\n    <lastmod>${hoje}</lastmod>\n  </url>`);
    return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${itens.join('\n')}\n</urlset>\n`;
}

// resumo em texto puro para assistentes de IA (formato llms.txt)
function gerarLlmsTxt(c) {
    const { contato } = c;
    return [
        '# LimaTec — Elétrica, Automação e Energia Solar (Bonito/MS)',
        '',
        `> ${c.sobre.paragrafo1}`,
        '',
        c.sobre.paragrafo2,
        '',
        '## Dados da empresa',
        '',
        `- Endereço: ${contato.logradouro}, ${contato.cidade}, ${contato.cep}, ${contato.pais}`,
        `- WhatsApp e telefone: ${contato.telefone} (ligações só em emergência)`,
        `- Atendimento: ${contato.horas}, ${contato.dias}`,
        `- Site: ${SITE}/`,
        '- Mapa e avaliações: https://maps.google.com/maps?cid=12539138949566125408',
        '- Instagram: https://www.instagram.com/limatec_bonito_ms/',
        '- Facebook: https://www.facebook.com/limatecbonitoms/',
        '',
        '## Serviços',
        '',
        ...c.servicos.map((s) => `- ${s.titulo}: ${s.texto}`),
        '',
        '## Perguntas frequentes',
        '',
        ...c.perguntas.flatMap((p) => [`### ${p.pergunta}`, '', p.resposta, ''])
    ].join('\n');
}

async function prerenderizar() {
    compilarBundleServidor();
    const servidor = require(path.join(TEMP, 'servidor.js'));

    const publicado = await buscarConteudoPublicado();
    if (publicado) servidor.aplicarConteudo(publicado);

    const modelo = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8');
    for (const rota of servidor.rotas) {
        const corpo = await servidor.renderizar(rota.path);
        const arquivo = rota.path === '/' ? 'index.html' : `${rota.path.slice(1)}.html`;
        const comPerguntas = { ...rota, perguntas: servidor.conteudoSite.perguntas };
        fs.writeFileSync(path.join(DIST, arquivo), montarPagina(modelo, comPerguntas, corpo, publicado));
        console.log(`pré-renderizado: dist/${arquivo}`);
    }

    fs.writeFileSync(path.join(DIST, 'sitemap.xml'), gerarSitemap(servidor.rotas));
    fs.writeFileSync(path.join(DIST, 'llms.txt'), gerarLlmsTxt(servidor.conteudoSite));
    fs.rmSync(TEMP, { recursive: true, force: true });
}

prerenderizar().catch((erro) => {
    console.error(erro);
    process.exit(1);
});
