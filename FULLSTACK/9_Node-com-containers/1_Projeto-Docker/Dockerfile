# Imagem base para executar uma aplicação node e a versão do alpine
FROM node:18-alpine3.20

# Diretório de trabalho do container
WORKDIR /usr/scr/app

# Copiando todos os arquivos do projeto para o container
COPY . .

# Instalando as dependências
RUN npm install

# Buildando o projeto de TS para JS
RUN npm run build

# mesma porta do backend
EXPOSE 3333

# Executando o projeto (script em package.json, cada elem do array é equivalente a 'run npm start')
CMD [ "npm", "start" ]

