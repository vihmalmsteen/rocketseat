Configuration to `webpack.config.js`:


```js
const path = require('path')
const HTMLWebPackPlugin = require('html-webpack-plugin');
const CopyWebPackPlugin = require('copy-webpack-plugin');

module.exports = {
    entry: path.resolve(__dirname, 'FULLSTACK', '5_JavaScript', '3_Antes-do-FW', '10_Projeto-Hair-day', 'main.js'),
    output: {
        filename: 'main.js',
        path: path.resolve(__dirname, 'FULLSTACK', '5_JavaScript', '3_Antes-do-FW', '10_Projeto-Hair-day', 'dist')
    },
    devServer: {
        static: {
            directory: path.resolve(__dirname, 'FULLSTACK', '5_JavaScript', '3_Antes-do-FW', '10_Projeto-Hair-day', 'dist'),
        },
        port: 3000,
        open: true,
        liveReload: true,
    },
    mode: 'development',
    plugins: [
        new HTMLWebPackPlugin({
            template: path.resolve(__dirname, 'FULLSTACK', '5_JavaScript', '3_Antes-do-FW', '10_Projeto-Hair-day', 'index.html'),
            favicon: path.resolve(__dirname, 'FULLSTACK', '5_JavaScript', '3_Antes-do-FW', '10_Projeto-Hair-day', 'src', 'assets', 'scissors.svg')
        }),
        new CopyWebPackPlugin({
            patterns: [
                {
                    from: path.resolve(__dirname, 'FULLSTACK', '5_JavaScript', '3_Antes-do-FW', '10_Projeto-Hair-day', 'src', 'assets'),
                    to: path.resolve(__dirname, 'FULLSTACK', '5_JavaScript', '3_Antes-do-FW', '10_Projeto-Hair-day', 'dist', 'src', 'assets')
                }
            ]
        })
    ],
    module: {
        rules: [
            {
                test: /\.css$/,
                use: ['style-loader', 'css-loader'],
                exclude: '/node_modules',
            },
            {
                test: /\.js$/,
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