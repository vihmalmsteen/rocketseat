/* 
Babel: Compilador JavaScript

Converte código escrito em uma versão do JS para outra,
permitindo usar recursos mais recentes em ambientes que 
não oferecem suporte para esses recursos. Como em navegadores
mais TbAirConditioningDisabled, etc.

Passos:
1. Instalar o Babel (https://babeljs.io/docs/usage)
    Ex.: npm install --save-dev @babel/core @babel/cli @babel/preset-env

2. Configurar o Babel
    Arquivo 'babel.config.js' ou ('babel.config.cjs') exatamente esse nome e de 
    preferência na raíz do projeto. A extensão do arquivo dependerá se o projeto 
    for type=module ou não. Conteúdo:
    module.exports = {
      presets: ['@babel/preset-env'],
    };


3. Compilar
    ./node_modules/.bin/babel path\to\file.js --out-dir folder-name
    Ex.: ./node_modules/.bin/babel FULLSTACK\5_JavaScript\3_Antes-do-FW\8_compilers\main.js --out-dir dist

Opcionalmente, colocar o build no arquivo package.json:
    "scripts": {
        "build": "babel FULLSTACK/5_JavaScript/3_Antes-do-FW/8_compilers/main.js --out-dir dist"
    }

Para executar o build:
    npm run build

Para manter o build automatico, colocar a flag --watch no arquivo package.json:
    "scripts": {
        "build": "babel FULLSTACK/5_JavaScript/3_Antes-do-FW/8_compilers/main.js --watch --out-dir dist"
    }
*/



class User {
    constructor(name, email) {
        this.name = name
        this.email = email
    }

    sendmsg() {
        console.log(`Mensagem enviada para:\n${this.name}\n${this.email}`)
    }
}

const newUser = new User('Joaquim', 'JcYJY@example.com')
newUser.sendmsg()

