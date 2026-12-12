module.exports = {
    devServer: {
        port: 8085, // Evita conflito com o Docker (Evolution API na 8080, Painel na 3000)
    },
    chainWebpack: (config) => {
        // Build auxiliar para Node, usado só por scripts/prerenderizar.js (ADR-0009)
        if (process.env.PRERENDER) {
            config.entryPoints.delete('app');
            config.entry('servidor').add('./src/entry-servidor.ts');
            config.target('node');
            config.devtool(false);
            config.output.libraryTarget('commonjs2').filename('servidor.js').chunkFilename('[name].js');
            config.externals([/^(vue|vue-router|@vue\/[\w-]+)(\/.*)?$/]);
            config.optimization.splitChunks(false).minimize(false);
            ['html', 'preload', 'prefetch', 'copy'].forEach((nome) => config.plugins.delete(nome));
            return;
        }
        // Carimba a data/hora do build no index.html (meta "deploy-em"),
        // lida pelo painel admin para mostrar o último deploy do site.
        config.plugin('html').tap((args) => {
            args[0].deployEm = new Date().toISOString();
            return args;
        });
    }
};
