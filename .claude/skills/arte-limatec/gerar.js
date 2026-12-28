// Gera as artes da LimaTec em PNG, sem dependências (Node 22+ e Chrome ou Edge instalado).
// Uso, na raiz do repositório: node .claude/skills/arte-limatec/gerar.js artes/<nome>.json
const fs = require('fs');
const os = require('os');
const path = require('path');
const { spawn } = require('child_process');

const RAIZ = path.resolve(__dirname, '../../..');
const ALTURAS = { status: 1920, feed: 1350, quadrado: 1080 };
const ler = (...p) => fs.readFileSync(path.join(...p), 'utf8');
const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const falhar = (msg) => { throw new Error(msg); };
const extrair = (texto, regex, oque) => (texto.match(regex) || falhar(`Não achei ${oque} no código do site.`))[1];

// --- marca: sempre lida do site ---
function lerMarca() {
    const logo = extrair(ler(RAIZ, 'src/components/LogoLimaTec.vue'), /(<svg class="quando-escuro"[\s\S]*?<\/svg>)/, 'o logo')
        .replace(/:style="[^"]*"/, '');
    return {
        tokens: extrair(ler(RAIZ, 'src/App.vue'), /:root \{([\s\S]*?)\}/, 'as cores'),
        fontes: extrair(ler(RAIZ, 'public/index.html'), /<link href="(https:\/\/fonts\.googleapis\.com[^"]+)"/, 'as fontes'),
        telefone: extrair(ler(RAIZ, 'src/uteis/conteudo.ts'), /telefone: '([^']+)'/, 'o telefone'),
        logo
    };
}

// baixa as fontes do site e embute no HTML, para a imagem nunca sair com fonte trocada
async function embutirFontes(url) {
    const baixar = async (u) => {
        const r = await fetch(u, { headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36' }, signal: AbortSignal.timeout(20000) })
            .catch(() => falhar('Não consegui baixar as fontes (sem internet?).'));
        return r.ok ? r : falhar(`O Google Fonts respondeu ${r.status}.`);
    };
    const css = await (await baixar(url)).text();
    // só o alfabeto latino: cobre o português
    const blocos = css.match(/\/\* latin \*\/\s*@font-face \{[^}]*\}/g) || falhar('O Google Fonts mudou de formato.');
    const urls = [...new Set(blocos.map((b) => b.match(/url\(([^)]+)\)/)[1]))];
    const dados = new Map(await Promise.all(urls.map(async (u) =>
        [u, Buffer.from(await (await baixar(u)).arrayBuffer()).toString('base64')])));
    return blocos.map((b) => b.replace(/url\(([^)]+)\)/, (_, u) => `url(data:font/woff2;base64,${dados.get(u)})`)).join('\n');
}

function lerMotivo(nome) {
    const arquivo = path.join(__dirname, 'motivos', `${nome}.svg`);
    if (!fs.existsSync(arquivo)) falhar(`Motivo "${nome}" não existe em motivos/.`);
    const svg = ler(arquivo);
    if (!svg.includes('viewBox="0 0 960 720"')) falhar('O motivo precisa de viewBox="0 0 960 720".');
    const proibido = svg.match(/#[0-9a-f]{3,8}\b|\b(?:style|fill|stroke|stroke-width|opacity|filter)=|<(?:style|image|text|script|filter|\w+Gradient|foreignObject)\b/i);
    if (proibido) falhar(`Motivo fora do padrão: "${proibido[0]}". Use só as classes do SKILL.md.`);
    for (const [, classe] of svg.matchAll(/class="([^"]*)"/g)) {
        if (!/^(traco|fino|corpo|energia|luz)$/.test(classe)) falhar(`Classe "${classe}" não existe no padrão.`);
    }
    return svg;
}

function lerFoto(foto) {
    const arquivo = path.resolve(RAIZ, foto);
    if (!fs.existsSync(arquivo)) falhar(`Foto não encontrada: ${foto}`);
    const tipo = { '.jpg': 'jpeg', '.jpeg': 'jpeg', '.png': 'png', '.webp': 'webp' }[path.extname(arquivo).toLowerCase()]
        || falhar('A foto precisa ser JPG, PNG ou WebP.');
    return `<img alt="" src="data:image/${tipo};base64,${fs.readFileSync(arquivo).toString('base64')}">`;
}

function montarHtml(arte, formato, marca) {
    const cena = arte.foto ? `<div class="cena foto">${lerFoto(arte.foto)}</div>` : `<div class="cena">${lerMotivo(arte.motivo)}</div>`;
    return `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8">
<style>${marca.fontes}
:root{${marca.tokens}}${ler(__dirname, 'modelo.css')}</style></head>
<body class="${formato}">
<header><div class="marca">${marca.logo}<span>LimaTec</span></div><div class="rotulo">${esc(arte.rotulo)}</div></header>
${cena}
<div class="conteudo"><h1>${esc(arte.titulo)} <em>${esc(arte.destaque)}</em></h1><p>${esc(arte.texto)}</p></div>
<footer><span>Elétrica · Automação · Energia Solar</span><strong>
<svg viewBox="0 0 24 24"><path d="M21 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20l1.2-5.1A8.5 8.5 0 1 1 21 11.5z"/></svg>${esc(marca.telefone)}</strong></footer>
</body></html>`;
}

// roda dentro da página: devolve a lista de problemas
async function conferir() {
    const erros = [];
    const fontes = ["800 90px Archivo", "400 34px 'Instrument Sans'", "600 28px 'Instrument Sans'"];
    const cargas = await Promise.all(fontes.map((f) => document.fonts.load(f).catch(() => [])));
    cargas.forEach((c, i) => { if (!c.length) erros.push(`fonte não carregou: ${fontes[i]}`); });
    await document.fonts.ready;
    await Promise.all([...document.images].map((i) => i.decode()));
    if (document.documentElement.scrollHeight > innerHeight) erros.push('o conteúdo não cabe na altura: encurte os textos');
    for (const el of document.querySelectorAll('.marca, .rotulo, h1, h1 em, p, footer span, footer strong')) {
        const faixa = document.createRange();
        faixa.selectNodeContents(el);
        const r = faixa.getBoundingClientRect();
        if (r.left < 71 || r.right > 1009) erros.push(`texto passa da margem: "${el.textContent.trim()}"`);
    }
    const [marca, rotulo] = ['.marca', '.rotulo'].map((s) => document.querySelector(s).getBoundingClientRect());
    if (marca.right + 24 > rotulo.left) erros.push('rótulo longo demais');
    if (document.querySelector('.cena').clientHeight < 300) erros.push('sobrou pouco espaço para a ilustração: encurte os textos');
    return erros;
}

// --- navegador (protocolo DevTools) ---
async function abrirNavegador() {
    const exe = [
        process.env.CHROME_PATH,
        'C:/Program Files/Google/Chrome/Application/chrome.exe',
        'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
        'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
        '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
        '/usr/bin/google-chrome'
    ].find((p) => p && fs.existsSync(p)) || falhar('Chrome ou Edge não encontrado (defina CHROME_PATH).');
    // perfil temporário: não toca no Chrome do usuário
    const perfil = fs.mkdtempSync(path.join(os.tmpdir(), 'arte-limatec-'));
    const processo = spawn(exe, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${perfil}`,
        '--no-first-run', '--hide-scrollbars', '--disable-extensions', '--disable-sync', '--disable-default-apps',
        '--disable-component-update', '--disable-background-networking', 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
    const url = await new Promise((ok, erro) => {
        let saida = '';
        const prazo = setTimeout(() => { processo.kill(); erro(new Error('O navegador não abriu em 20s.')); }, 20000);
        processo.stderr.on('data', (d) => {
            saida += d;
            const m = saida.match(/DevTools listening on (ws:\S+)/);
            if (m) { clearTimeout(prazo); ok(m[1]); }
        });
        processo.on('error', erro);
    });
    const ws = new WebSocket(url);
    await new Promise((ok, erro) => { ws.onopen = ok; ws.onerror = () => erro(new Error('Sem conexão com o navegador.')); });
    const pendentes = new Map();
    let id = 0;
    ws.onmessage = ({ data }) => {
        const m = JSON.parse(data);
        const p = pendentes.get(m.id);
        if (!p) return;
        pendentes.delete(m.id);
        if (m.error) p.erro(new Error(m.error.message)); else p.ok(m.result);
    };
    const enviar = (method, params = {}, sessionId) => new Promise((ok, erro) => {
        pendentes.set(++id, { ok, erro });
        ws.send(JSON.stringify({ id, method, params, sessionId }));
    });
    const fechar = async () => {
        const saiu = new Promise((ok) => processo.once('exit', ok));
        enviar('Browser.close').catch(() => {});
        const prazo = setTimeout(() => processo.kill(), 5000);
        await saiu;
        clearTimeout(prazo);
        ws.close();
        try {
            fs.rmSync(perfil, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
        } catch {
            // o Windows ainda segura algum arquivo do perfil temporário: não atrapalha a arte
        }
    };
    return { enviar, fechar };
}

async function abrirAba(enviar) {
    const { targetId } = await enviar('Target.createTarget', { url: 'about:blank' });
    const { sessionId } = await enviar('Target.attachToTarget', { targetId, flatten: true });
    return (metodo, params) => enviar(metodo, params, sessionId);
}

async function fotografar(cmd, html, altura) {
    await cmd('Emulation.setDeviceMetricsOverride', { width: 1080, height: altura, deviceScaleFactor: 1, mobile: false });
    const { frameTree } = await cmd('Page.getFrameTree');
    await cmd('Page.setDocumentContent', { frameId: frameTree.frame.id, html });
    const r = await cmd('Runtime.evaluate', { expression: `(${conferir})()`, awaitPromise: true, returnByValue: true });
    if (r.exceptionDetails) falhar(r.exceptionDetails.exception?.description || r.exceptionDetails.text);
    const { data } = await cmd('Page.captureScreenshot', { format: 'png' });
    return { erros: r.result.value, png: Buffer.from(data, 'base64') };
}

async function principal() {
    const entrada = process.argv[2] || falhar('Informe o arquivo: artes/<nome>.json');
    const arte = JSON.parse(fs.readFileSync(entrada, 'utf8'));
    for (const campo of ['rotulo', 'titulo', 'destaque', 'texto']) if (!arte[campo]) falhar(`Falta "${campo}" no JSON.`);
    if (!arte.motivo === !arte.foto) falhar('Informe "motivo" ou "foto" (só um dos dois).');
    const formatos = arte.formatos || Object.keys(ALTURAS);
    for (const f of formatos) if (!ALTURAS[f]) falhar(`Formato "${f}" não existe. Use: ${Object.keys(ALTURAS).join(', ')}.`);

    const marca = lerMarca();
    marca.fontes = await embutirFontes(marca.fontes);
    const paginas = formatos.map((f) => ({ f, html: montarHtml(arte, f, marca) }));
    const pasta = path.join(path.dirname(entrada), path.basename(entrada, '.json'));
    fs.mkdirSync(pasta, { recursive: true });

    const { enviar, fechar } = await abrirNavegador();
    let prazo;
    const limite = new Promise((_, erro) => { prazo = setTimeout(() => erro(new Error('O navegador travou (45s).')), 45000); });
    try {
        await Promise.race([limite, gerarTodas()]);
    } finally {
        clearTimeout(prazo);
        await fechar();
    }

    // um formato por vez: o Chrome pausa abas em segundo plano e a foto delas trava
    async function gerarTodas() {
        const cmd = await abrirAba(enviar);
        for (const { f, html } of paginas) {
            const { erros, png } = await fotografar(cmd, html, ALTURAS[f]);
            const destino = path.join(pasta, `${f}.png`);
            if (erros.length) {
                process.exitCode = 1;
                console.error(`RECUSADA ${f}:\n  - ${erros.join('\n  - ')}`);
                continue;
            }
            fs.writeFileSync(destino, png);
            console.log(`ok ${destino} (${Math.round(png.length / 1024)} KB)`);
        }
    }
}

principal().catch((e) => { console.error(`ERRO: ${e.message}`); process.exitCode = 1; });
