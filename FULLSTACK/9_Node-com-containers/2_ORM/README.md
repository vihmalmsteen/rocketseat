**ORM**

Um ORM (*Object Relational Mapper*) é uma ferramenta que facilita o trabalho com bancos de dados em aplicações, permitindo que se interaja com o banco sem escrever consultas SQL diretamente.
Com o ORM, manipula-se tabelas e dados como se fossem objetos com a linguagem de programação, simplificando a leitura, escrita e manutenção do código. Ele também cuida da conversão dos dados entre banco de dados relacional (tabelas) e os objetos do código. Alguns pontos-chave:

* **Abstração:** O ORM cria uma camada de abstração entre o banco de dados e o código do aplicativo, permitindo que os desenvolvedores trabalhem com objetos em vez de registros e tabelas.

* **Mapeamento:** Ele mapeia classes e objetos do código para tabelas e colunas do banco de dados. Por exemplo, uma classe Usuário pode ser mapeada para uma tabela usuarios.

* **CRUD Simplificado:** Com ORM, operações comuns de banco de dados, como Criar, Ler, Atualizar e Deletar (CRUD), podem ser realizadas usando métodos de objeto em vez de instruções SQL.

* **Portabilidade:** O uso de ORM pode facilitar a migração entre diferentes sistemas de gerenciamento de banco de dados (SGBDs), já que a lógica de interação com o banco é encapsulada na camada de mapeamento.

* **Validação e Segurança:** Muitos ORMs incluem recursos para validação de dados e prevenção de injeções SQL, ajudando a tornar o código mais seguro.


**ORM vs QueryBuilder:** A principal diferença entre eles é o nível de abstração e como eles interagem com o banco de dados.

![alt text](./pics/ormVSqbuilder.png)

