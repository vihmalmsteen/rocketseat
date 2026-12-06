**Docker**

Sistema de **virtualização não convencional**. Proporciona um ambiente isolado com os recursos que a aplicação precisa para funcionar (scripts, dependências, bibliotecas). Ou seja, temos um container com a nossa aplicação, o qual pode ser levado inteiro para outro ambiente, sem a preocupação de pré-requisitos instalados neste outro ambiente, versão de SO, permissionamento, etc. Uma vez que todos os pré-requisitos e configurações estão dentro do container.

**Dockerfile**

![alt text](./pics/dockerfile.png)

**Virtualização convencional** é uma tecnologia que permite a criação de várias instâncias (máquinas virtuais) em um único hardware físico, de maneira que cada uma delas opere como um sistema independente. Isso é feito por meio de um software chamado hipervisor ou gerenciador de máquinas virtuais, que se coloca entre o hardware e as máquinas virtuais. Cada máquina virtual (MV) pode rodar um sistema operacional diferente e ter suas próprias aplicações, arquivos e configuração. Elas compartilham recursos do hardware subjacente, como CPU, memória, disco e rede, mas são isoladas uma da outra.

A **virtualização não convencional**, em vez de criar máquinas virtuais completas, ela geralmente compartilha o núcleo do sistema operacional (kernel) entre múltiplas instâncias e ambientes isolados. Essa abordagem virtualiza o sistema operacional. Assim, cada aplicação ou serviço roda em um ambiente isolado, mas todos compartilham o mesmo núcleo do sistema operacional. O desempenho tende a ser superior em comparação com a virtualização convencional além de ser mais fácil escalar e criar ambientes adicionais, uma vez que não há a necessidade de provisionar um sistema operacional completo para cada instância. <font color="salmon">**Um exemplo de virtualização não convencional são os containers**</font>, que são uma forma popular de virtualização não convencional. Ferramentas como <font color="salmon">**Docker**</font> e <font color="salmon">**Kubernetes**</font> permitem que aplicações e suas dependências sejam empacotadas em containers, que compartilham o mesmo núcleo do sistema operacional, mas mantêm um nível de isolamento. Isso facilita a portabilidade e a consistência entre diferentes ambientes.

![alt text](./pics/convvsnaoconv.png)

**Isolamento**

![alt text](./pics/Isolamento.png)

**Imagens no Docker**

No Docker, uma imagem é um arquivo que contém todos os componentes necessários para executar uma aplicação, incluindo o código da aplicação, bibliotecas, dependências e configurações do sistema operacional. As imagens são imutáveis e podem ser utilizadas para criar contêineres, que são instâncias em execução de uma imagem.

As imagens são construídas em camadas, onde cada camada representa uma modificação ou adição ao sistema de arquivos. Isso permite que o Docker reutilize camadas comuns entre diferentes imagens, economizando espaço e tornando o processo de construção mais eficiente. As imagens são frequentemente armazenadas em registros (registries), como o Docker Hub, onde podem ser compartilhadas e distribuídas.

Em resumo, uma imagem no Docker é uma espécie de "snapshot" do ambiente necessário para rodar uma aplicação, que pode ser facilmente distribuído e implantado em qualquer máquina que tenha o Docker instalado. O Docker disponibiliza diversas imagens no seu [portal](https://hub.docker.com/) para instalação:

![alt text](./pics/dockerHub.png)

**Container**

Um container é uma instância em execução de uma imagem Docker. Ele é criado a partir de uma imagem e pode ser executado, parado e removido. Os containers são efêmeros por natureza, o que significa que podem ser facilmente criados e destruídos. Justamente por serem **efêmeros**, de fácil criação e destruição a partir de uma imagem, na **necessidade de armazenar dados** é importante que isto seja **feito em ambiente externo**, fora do container para evitar perda de informação.
Há dois modos de criar e rodar containeres:

Com Dockerfile:

![alt text](./pics/docker-container-dockerfile.png)


A partir de imagens:

![alt text](./pics/docker-container-img.png)

**Configurando o Docker**

1. **Baixar e instalar o [Docker](https://www.docker.com/):** Ao instalar o Docker desktop, ele precisa estar em execução. Basta abrir o Docker Desktop:

![alt text](./pics/docker_desktop.png)

2. **Criar o arquivo de configuração Dockerfile:** Deve ficar dentro da pasta raíz do projeto, sem qualquer extensão.

```dockerfile
# Imagem base para executar uma aplicação node e a versão do alpine
FROM node:18-alpine3.20

# Diretório de trabalho do container.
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
```

3. **Criar arquivo .dockerignore:** Também na raíz do projeto, inserindo os arquivos e pastas a serem ignorados pelo container. Como:

```
node_modules
dist
Dockerfile
.git
.dockerignore
.gitignore
```

4. **Construir e rodar o container:** No próprio terminal, alguns comandos podem ser executados:

```bash
docker ps -a                     # Lista os containeres existentes. Sem a flag lista somente os ativos.
docker images                    # lista as imagens de containeres criadas
docker build -t imgName .        # Buildar a imagem do container. Outra opcao: docker build -t imgName -f dockerFileName
docker run -p 3333:3333 imgName  # executa um container de uma determinada porta. O último param é o nome da imagem ou seu ID
```

Após buildar (3º comando), a imagem estará diponível no Docker Desktop ou visível no CMD com `docker images`.

![alt text](./pics/dockerImgs.png)

Dando Com o comando `docker run -p 3333:3333 app` (já que o nome da imagem dada é `app`), o container estará em execução e o servidor do projeto em node disponível:

![alt text](./pics/containerRunning.png)

Outra opção é rodar a imagem do container em background para liberar o terminal para uso. Com o comando:

```bash
docker run -p 3333:3333 -d app
```

**Logs e histórico**

Comandos:

```bash
docker logs ID                # lista os logs do container em execução, que pode ser verificado com 'docker ps'
docker history app            # histórico de comandos da imagem do container
```

**Estados do container**

Comandos:

```bash
docker pause ID              # pausa a execução da img de um container. O ID é o mesmo da img em 'docker ps'
docker unpause ID            # retorna a execução de um container pausado.
docker stop ID               # Para a execução do container. Necessário para remover um container.
docker rm ID                 # Remove um container.
docker rm -f ID              # Remove um container de maneira forçada, sem stopar sua execução.
docker rmi ID                # Remove a imagem de um container.
```

**Tags para versionar imagens**

Comando:

```bash
docker build -t imgName:tag1 .
docker build -t imgName:tag2 .
```

Ao buildar, basta utilizar, após o nome da imagem, dois-pontos e o nome da tag. Rodando `docker build -t api:v1 .` e `docker build -t api:v2 .`, teremos duas imagens construídas:

![alt text](./pics/imgsTags.png)

Note que cada imagem possui um ID. O que permite remover separadamente com `docker rmi ID`.

**Acessando diretório do container**

Supondo que não haja nenhuma imagem, construir uma executar o container:

```bash
docker build -t api .
docker run -p 3333:3333 -d api
```

Agora, para navegar até o WORKDIR setado no Dockerfile e listando os arquivos contidos nele:

```bash
docker exec -it 662d62292fdf //bin/sh
ls
```

![alt text](./pics/docker-workdir.png)

Criar um arquivo:

```bash
touch teste.js
```

Ao listar os arquivos com `ls` ele existirá. Mas, ao sair da pasta WORKDIR com o comando `exit`, stopar o container e rodar novamente, este arquivo não mais existirá. Isto é a efemeridade dos containers em Docker. Por isso a necessidade de armazenar dados externamente.

**Criando volumes**

Volumes são criados para armazenar dados de containeres e não serem perdidos quando eles forem stopados. Para criar um volume:

```bash
docker volume create api-volume     # cria um volume de nome "api-volume"
docker volume ls                    # lista os volumes
```

Com um volume criado, antes de construir um container com o comando run, a flag do volume deve ser informada:

```bash
docker run -v api-volume:/usr/scr/app -p 3333:3333 -d api
```

Para checar o volume, pode-se inspecionar as configurações do container em execução:

```bash
docker inspect 880924c4521d              # "880924c4521d" é o id do container em execução
```

O volume estará configurado na chave `Mounts`:

```json
"Mounts": [
            {
                "Type": "volume",
                "Name": "api-volume",
                "Source": "/var/lib/docker/volumes/api-volume/_data",
                "Destination": "/usr/scr/app",
                "Driver": "local",
                "Mode": "z",
                "RW": true,
                "Propagation": ""
            }
        ],
```

Agora, qualquer arquivo ou dado persistido será armazenado no volume `api-volume`:

```bash
docker exec -it 662d62292fdf //bin/sh                              # entra na pasta do WORKDIR
touch teste.js                                                     # cria/persiste um arquivo
exit                                                               # sai do WORKDIR
docker stop 662d62292fdf                                           # para de rodar o container
docker run -v api-volume:/usr/scr/app -p 3333:3333 -d api          # roda novamente o container
docker exec -it d5eb98adaa98 //bin/sh                              # entra novamente na WORKDIR
ls                                                                 # lista os arquivos, que conterá o arquivo persistido
```

![alt text](./pics/dockervolumefiletest.png)

Para **remover um volume**, mesmo que um container esteja parado, se ele tiver sido executado com algum volume setado, ele precisa ser encerrado e destruído para que seja possível remover um volume:

```bash
docker ps -a                      # lista os containeres, ativos e inativos
docker container prune            # OPCIONAL: para remover TODOS os containeres inativos
docker rm d5eb98adaa98            # remover pontualmente um container
docker volume rm api-volume       # remove o volume
```

**Postgres - Criando um container pela imagem do Docker Hub**

É possível criar um container sem uma imagem local criada com Dockerfile, através do Docker Hub.
Buscando no Docker Hub a página do [postgres](https://hub.docker.com/_/postgres)

![alt text](./pics/dockerhub-postgres.png)

```bash
docker run --name db-postgres -e POSTGRES_USER=postgres -e POSTGRES_PASSWORD=postgres -p 5432:5432 -d postgres
```

Rodando o comando acima, um container do DB do Postgres é criado. Dos comandos acima:

1. **`--name db-posgres`:** Aqui, estamos atribuindo um nome ao contêiner que estamos criando. Neste caso, o contêiner será chamado de "db-postgres". Isso facilita a identificação e o gerenciamento do contêiner posteriormente;
2. **`-e POSTGRES_USER`:** Esta opção define uma variável de ambiente dentro do contêiner. Estamos especificando que o usuário do banco de dados será "postgres". Esta é a credencial padrão para o PostgreSQL;
3. **`-e POSTGRES_PASSWORD`:** Similar à opção anterior, aqui estamos definindo a senha do usuário "postgres" como "postgres". Isso é necessário para acessar o banco de dados posteriormente;
4. **`-p 5432:5432`:** Esta opção mapeia a porta 5432 do contêiner (que é a porta padrão do PostgreSQL) para a porta 5432 do host. Isso permite que você se conecte ao banco de dados PostgreSQL do seu sistema local, usando essa mesma porta;
5. **``-d``:** Esta flag indica que o contêiner deve ser executado em segundo plano (modo "detached"), ou seja, ele será iniciado em background e liberará o terminal para outros comandos;
6. **`postgres`:** Este é o nome da imagem Docker que será usada para criar o contêiner. No caso, estamos usando a imagem oficial do PostgreSQL disponível no Docker Hub.

Em resumo, esse comando configura e inicia um contêiner PostgreSQL que ficará rodando em segundo plano, acessível pela porta 5432, com um usuário e senha padrão definidos. Isso é útil para desenvolvimento e teste de aplicações que necessitam de um banco de dados PostgreSQL.

O comando acima deve ser executado sempre que se desejar criar um container e instanciar o Postgres. Em um RDBS, pode-se conectar ao DB com as credenciais de USER e PASSWORD passadas na criação do container (ambos `postgres`).

![alt text](./pics/rdbs-postgres.png)

**Docker Compose**

![alt text](./pics/docker-compose-app.png)

O Docker Compose é uma ferramenta [instalável](https://docs.docker.com/compose/install/) que permite definir e gerenciar aplicações multi-contêineres com o Docker. Com o Docker Compose, você pode configurar todos os contêineres que sua aplicação necessita, especificando suas dependências e a forma como eles se comunicam entre si, utilizando um simples arquivo de configuração em formato YAML, geralmente chamado de docker-compose.yml.

Principais características do Docker Compose:

* ***Definição Simplificada:** Em vez de executar comandos do Docker individualmente para cada contêiner, você pode definir todos os serviços necessários em um único arquivo. Isso torna o processo muito mais fácil e repetível.

* **Orquestração de Vários Contêineres:** Docker Compose permite que você defina e inicie múltiplos contêineres relacionados como parte de uma única aplicação. Por exemplo, uma aplicação web pode precisar de um contêiner para o servidor da aplicação, outro para o banco de dados e assim por diante.

* **Facilidade de Uso:** Para iniciar ou parar a aplicação, você pode usar comandos simples (docker-compose up para iniciar e docker-compose down para parar). Isso simplifica muito a gestão de aplicações complexas.

* **Ambientes de Desenvolvimento:** Docker Compose é amplamente utilizado para configurar ambientes de desenvolvimento, permitindo que os desenvolvedores simulem facilmente a infraestrutura que a aplicação usará em produção.

* **Variáveis de Ambiente:** É fácil integrar variáveis de ambiente e configurações que podem ser alteradas dependendo do ambiente (desenvolvimento, teste ou produção).

Se a instalação for bem sucedida, checar no terminal com `docker-compose --version`.

Após a instalação, configurar o **arquivo docker-compose.yml na raíz do projeto**:

```yml
version: '3.9'                             # versão da especificação do Docker Compose que está sendo usada


services:                                  # Define os contêineres que compõem a aplicação. Cada contêiner é chamado de "serviço".
  app:                                     # Serviço 1, cujo nome do serviço para a aplicação Node.js é "app".
    build:                                 # Especifica como construir a imagem para o serviço
      context: .                           # O diretório onde o Docker irá procurar o Dockerfile e todos os arquivos necessários. Neste caso, . refere-se ao diretório atual onde o docker-compose.yml está localizado.
      dockerfile: Dockerfile               # O nome do arquivo Dockerfile a ser usado para construir a imagem. O nome padrão é Dockerfile, portanto, esta linha é opcional se o arquivo estiver com esse nome.
    image: nodejs                          # Nome da imagem do contêiner
    container_name: app                    # Um nome personalizado para o contêiner que será criado
    ports:                                 # Especifica o mapeamento XXXX:YYYY de portas entre a máquina host (XXXX) e o contêiner (YYYY). 
      - "3333:3333"                        # Neste caso, a porta 3333 do contêiner será acessível na porta 3333 do host.
    depends_on:                            # Indica que o serviço app depende do serviço postgres. Isso garante que o contêiner postgres seja iniciado antes do contêiner app, embora não garanta que o banco de dados esteja pronto para uso.
      - postgres
    
  postgres:                                # Serviço 2, cujo nome do serviço para o banco de dados PostgreSQL é "postgres".
    image: postgres                        # Usará a imagem oficial do PostgreSQL a partir do Docker Hub, uma vez que "build" não foi usado.
    container_name: postgres               # Um nome personalizado para o contêiner que será criado
    ports:                                 # Especifica o mapeamento de portas entre a máquina host (XXXX) e o contêiner
      - "5432:5432"                        # Aqui, o serviço mapeia a porta 5432 (porta padrão do PostgreSQL) do contêiner para a porta 5432 do host, possibilitando conexões externas ao banco de dados.
    environment:                           # Define variáveis de ambiente que são passadas para o contêiner no momento da inicialização
      POSTGRES_USER: docker                # Nome de usuário do banco de dados
      POSTGRES_PASSWORD: docker            # Senha do usuário do banco de dados
      POSTGRES_DB: api                     # Nome do banco de dados a ser criado na inicialização
    volumes:                               # Define volumes para armazenar dados do banco de dados
      - database:/var/lib/postgresql/data  # Um volume chamado database é mapeado para /var/lib/postgresql/data, que é o local onde o PostgreSQL armazena seus dados. Isso significa que os dados do banco de dados serão persistidos mesmo que o contêiner seja removido ou parado.

volumes:                                   # Define volumes que podem ser usados por um ou mais serviços.
  database:                                # O volume database é definido, mas você não precisa especificar um caminho se só estiver usando um volume gerenciável pelo Docker. O Docker vai criar um volume vazio persistente para você.
```

Por fim, para **executar o docker-compose**, criando e executando os containeres "app" e "postgres":

```bash
docker-compose up -d
```

Ambos containeres serão montados e executados. Checando com `docker ps`:

![alt text](./pics/compose-check-docker-ps.png)

Portanto, tanto o `app` está em execução quanto o banco de dados. Checando ambos:

* Aplicação do projeto `app` em `localhost:3333`:

![alt text](./pics/containerRunning.png)

* Banco de dados Postgresql em `localhost:5432`:

![alt text](./pics/dbeaver-postgres-check.png)

