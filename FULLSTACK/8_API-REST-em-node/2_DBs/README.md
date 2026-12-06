**Bancos de dados**

A vantagem de usar bancos de dados é:

1. **Escalabilidade:** suporta grandes volumes de dados;
2. **Eficiência:** Melhora a performance de sistemas e aplicações;
3. **Organização e acesso rápido:** dados estruturados e acessíveis;
4. **Integridade e confiabilidade:** dados consistentes e protegidos.

Um DB relacional organiza os dados em tabelas estruturadas, com linhas e colunas. E **estabelece relações lógicas entre essas tabelas com chaves comuns**.

![alt text](image-1.png)

Dos bancos de dados relacionais mais utilizados, como MySQL, PostgreSQL, etc, a opção mais simples é o SQLite:

1. **Arquivo único:** todos os dados, incluindo definições de tabelas, índices e a própria informação armazenada, são mantidos em um único arquivo de disco.
2. **Auto suficiente:** O SQLite não depende de nenhuma instalação externa ou configuração de servidor, e pode ser incorporado diretamente em uma aplicação.

Portanto, para incorporar e utilizar o SQLite em uma aplicação, basta:

1. Criar um arquivo como `database.db`;
2. Instalar um RDBS (DBeaver, BeeKeeper, DataGrip, etc) e conectar ao arquivo criado.

![alt text](image-2.png)


