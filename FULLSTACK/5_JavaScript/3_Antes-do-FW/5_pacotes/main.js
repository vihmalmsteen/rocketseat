/*
PACOTES

É um conjunto de módulos que são exportados e importados em um único arquivo.
Os pacotes ajudam a organizar e gerenciar o seu código em um projeto de JavaScript.
O pacote dayjs é um exemplo de um pacote que auxilia na manipulação de datas.


GERENCIADORES DE PACOTES

NPM (Node Package Manager)
Yarn
Bower

São alguns exemplos de gerenciadores de pacotes:
https://npmjs.org
https://yarnpkg.com
https://bower.io

Os gerenciadores de pacotes são usados para instalar e gerenciar pacotes.
O NPM, por exemplo, é instalado ao instalar o node. O yarn é instalado por fora.
No link NPM, por exemplo, pode se pesquisar os pacotes disponíveis.


Em um projeto, o arquivo package.json serve para especificar as dependências 
do projeto e suas versões. O package.json é um arquivo JSON que define as 
dependências e as versões dos pacotes. Ele é usado pelo gerenciador de pacotes 
como um arquivo de configuração. O package.json é usado pelo gerenciador de pacotes 
como um arquivo de configuração.

Para gerar o arquivo package.json, basta executar o seguinte comando no terminal:

npm init -y

Exemplo de arquivo package.json:
{
    "name": "my-project",
    "version": "1.0.0",
    "description": "",
    "main": "index.js",
    "scripts": {
        "test": "echo \"Error: no test specified\" && exit 1"
    },
    "keywords": [],
    "author": "",
    "license": "ISC",
    "dependencies": {
        "dayjs": "^1.11.7"
}}


Nas dependencias podem haver dependencias de produção e desenvolvimento. Exemplo:

"dependencies": {
    "dayjs": "^1.11.7",
    "dayjs": {
        "dev": true
    }
}

Ou ainda:

"devDependencies": {
    "dayjs": "^1.11.7"
}



A leitura da vertsão de um pacote pode ser feita com o seguinte comando:
npm view dayjs version

O pacote dayjs tem uma versão de 1.11.7.


No momento de instalar as dependências, os símbolos ^ e ~ são usados para 
especificar as versões mais recentes. Por exemplo:
npm install dayjs@^1.11.7   -> instala exatamente essa versão
npm install dayjs@~1.11.7   -> instala pelo menos essa versão
npm install dayjs           -> instala a mais recente


Para instalar todas as dependências, basta executar o seguinte comando:
npm install
*/


