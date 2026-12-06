const path = require('path')
const HTMLWebPackPlugin = require('html-webpack-plugin');
const CopyWebPackPlugin = require('copy-webpack-plugin');

module.exports = {
    entry: path.resolve(__dirname, 'FULLSTACK', '5_JavaScript', '3_Antes-do-FW', '11_Desafio-PetShop', 'src', 'main.js'),
    output: {
        filename: 'main.js',
        path: path.resolve(__dirname, 'FULLSTACK', '5_JavaScript', '3_Antes-do-FW', '11_Desafio-PetShop', 'dist')
    },
    devServer: {
        static: {
            directory: path.resolve(__dirname, 'FULLSTACK', '5_JavaScript', '3_Antes-do-FW', '11_Desafio-PetShop', 'dist'),
        },
        port: 3000,
        open: true,
        liveReload: true,
    },
    mode: 'development',
    plugins: [
        new HTMLWebPackPlugin({
            template: path.resolve(__dirname, 'FULLSTACK', '5_JavaScript', '3_Antes-do-FW', '11_Desafio-PetShop', 'index.html'),
            favicon: path.resolve(__dirname, 'FULLSTACK', '5_JavaScript', '3_Antes-do-FW', '11_Desafio-PetShop', 'assets', 'dog.svg')
        }),
        new CopyWebPackPlugin({
            patterns: [
                {
                    from: path.resolve(__dirname, 'FULLSTACK', '5_JavaScript', '3_Antes-do-FW', '11_Desafio-PetShop', 'assets'),
                    to: path.resolve(__dirname, 'FULLSTACK', '5_JavaScript', '3_Antes-do-FW', '11_Desafio-PetShop', 'dist', 'assets')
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