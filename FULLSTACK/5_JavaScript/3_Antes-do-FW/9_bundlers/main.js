/*
BUNDLERS

Agrupa (empacota) arquivos JavaScript e CSS em um arquivo .bundle.js ou .bundle.css para
serem carregados no HTML de forma otimizada.
No geral, um bundler tem duas etapas:

1. Gráfico de dependência: Cria um grafo de dependência entre os arquivos JavaScript e CSS.
2. Empacotamento: Cria um arquivo .bundle.js ou .bundle.css.


Instalando o Bundler Webpack (https://webpack.js.org/)

O webpack é um bundler popular para JavaScript. Ele pode ser instalado globalmente além de duas 
dependências para CSS e a do Babel:

    npm install webpack webpack-cli --save-dev                                  webpack
    npm install style-loader, css-loader --save-dev                             css
    npm install @babel/core @babel/preset-env babel-loader --save-dev           babel
    npm install copy-webpack-plugin --save-dev                                  assets

Configurar no package.json
    "scripts": {
        "build": "webpack ./FULLSTACK/5_JavaScript/3_Antes-do-FW/9_bundlers/main.js --watch"
    }
}

Também configurar o arquivo 'webpack.config.js' na raíz do projeto:

    ```
    const path = require('path')
    const HTMLWebPackPlugin = require('html-webpack-plugin')

    module.exports = {
        entry: path.resolve(__dirname, 'FULLSTACK', '5_JavaScript', '3_Antes-do-FW', '9_bundlers', 'main.js'),
        output: {
            filename: 'main.js',
            path: path.resolve(__dirname, 'dist')
        },
        mode: 'development',
        plugins: [new HTMLWebPackPlugin()],
        module: {
            rules: [
                {
                    test: /\.css$/i,
                    use: ['style-loader', 'css-loader'],
                    exclude: '/node_modules',
                },
                {
                    test: /\.js$/i,
                    exclude: /node_modules/,
                    use: {
                        loader: "babel-loader",
                        options: {
                            presets: [['@babel/preset-env', {targets: 'defaults'}]]
                        }
                    }
                }
            ]
        }
    };
    ```

Ao fim, rodar o script 'npm run build' para fazer a compilação. 

NOTA: caso reclame, pode ser a importacao de path. Ele dirá se deve ser usado commonJS ou notacao ES6.
Usar a extensão .cjs no 'webpack.config' pode ajudar.


O bundler será gerado em uma pasta na raíz do projeto, que pela configuração se chamará dist.
Ao rodar o index.html dessa pasta, a página terá as configurações de CSS, JS e Babel embutidas.

*/

import './CSS/styles.css'
import { title } from './JS/components.js'
title('Webpack Bundler')

