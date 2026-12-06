<h1>1. TYPESCRIPT</h1>

TypeScript é um superset do JavaScript que adiciona tipagem estática opcional e outros recursos avançados à linguagem. Desenvolvido pela Microsoft, o TypeScript é projetado para ajudar os desenvolvedores a escrever código mais robusto e escalável, facilitando a detecção de erros durante o desenvolvimento, ao invés de em tempo de execução.

Principais características:

1. **Tipagem Estática:** Permite que os desenvolvedores definam tipos para variáveis, parâmetros de funções e retornos, o que ajuda a evitar muitos tipos de erros comuns.

2. **Compilação para JavaScript:** O código TypeScript é transpilado (convertido) para JavaScript, o que significa que é totalmente compatível com qualquer ambiente que suporte JavaScript.

3. **Suporte a ES6+:** TypeScript suporta muitos recursos do ECMAScript mais recente, permitindo o uso de classes, módulos, e async/await, entre outros.

4. **Interface e Tipos Personalizados:** Permite que os desenvolvedores definam suas próprias interfaces e tipos, facilitando a modelagem de dados complexos.

5. **Ferramentas e IDEs:** TypeScript oferece excelente suporte em editores e IDEs, como Visual Studio Code, com recursos como realce de sintaxe, autocompletar, e verificação de erros em tempo real.

Usar TypeScript é uma boa escolha para projetos maiores ou quando a manutenção e a escalabilidade são preocupações importantes, pois torna o código mais claro e menos propenso a erros.

1. Instalar (abaixo, instala globalmente):

```bash
npm install -g typescript
```

**NOTA:** é bom instalar em dependências de desenvolvimento (com a flag --save-dev) porque no navegador não usar typescript. Ou seja, para produção não precisa de TS.

2. Iniciar um projeto:
```bash
npm init -y         // projeto node (arquivo packages.json)
tsc --init          // projeto ts (arquivo tsconfig.json)
```

3. Codar em TypeScript com arquivos de extensão `.ts`. Em seguida, compilar com o `TypeScript Compiler` (criará um
arquivo JS do projeto compilado):

```bash
tsc
```

4. Para rodar o projeto, usar o node:

```bash
node path/to/compiledFile.js
```

<h1>2. Tipos primitivos</h1>

Tipando uma variável em TS:

```ts
let variavel: number            // boolean, text, ou qualquer outro tipo primitivo

variavel = 10
variavel = 'Beto'      // gera erro
variavel = true        // gera erro

```

O TypeScript também consegue tipar ao imputar um valor no momento da declaração da variável:

```ts
let nome = 'Joao'
console.log(typeof nome)      // string
```

No TS, também é possível fazer uma variável **aceitar qualquer tipo**, basta declarar explicitamente que a variável é do **tipo any**.

```ts
let message: any

message = 240    // aceita
message = 'Olá'  // aceita
message = true   // aceita
```

**Tipar listas** também é possível pela sintaxe:

```ts
// declarando explicitamente
let names: string[] = ['ana', 'beto', 'claudio']
let numbers: number[] = [1, 2, 3]

// deixando o TS deduzir o tipo
let products = ['cabo', 'fio', 'tela']       // ts entende ser um array de strings
```


**Tipagem em funções**, quando não usado, o tipo de cada variável será *any* por padrão. Para declarar os tipos nos params de uma função:

```ts
// params do tipo any
function fn1(x, y){
    return x+y
}

// tipando params
function fn2(x:number, y:number){
    return x+y
}

// objs como params
function fn3({ x, y }:{ x:number, y:number }) {
    return x+y
}

fn3({3, 4})
```

Também é possível **tipar o retorno da função** para evitar inconssistência dentro da função ou fora com o valor dela retornado:

```ts
function fn(x:number, y:number):number {
    const result = x + y
    return result
}

fn(2,2)      // nao reclama
fn(2,'2')    // nao reclama
```

Para **tipar objetos** também é possível:

```ts
let obj: {name: string, age:int, avatarUrl?: string} = {
    name: 'vitor',
    age: 33
}

// nota: avatarUrl por ter interrogação é opcional
```

Pode haver situações em que haja múltiplos tipos. Como, por exemplo, uma requisição em uma API, podendo retornar um obj como string 
ou mesmo não ter qualquer retorno (null). É possível tipar variáveis com tipos voláteis com o operador de OR:

```ts
const response = string | null | number

response = 'Olá'     // ok
response = null      // ok
response = 12        // ok
response = true      // nok
```

<h1>3. Tipos personalizados</h1>

Tipagens personalizadas são feitas com o comando *interface*:

```ts
// tipo Product personalizado que possui 2 propriedades (id e name)
interface Product {
    id: number,
    name: string
}

function newProduct(product: Product) {
    return product
}

const novoProduto = newProduct( {12, 'Fogão'} )
```

**Interfaces** podem ser estendidas de outras **interfaces**, recenbendo as propriedades da interface mãe. Funcionando
igual às classes:

```ts
interface Person {
    id: number,
    name: string
}

interface Teacher extends Person {
    subjects: string[]
}

interface Student extends Person {
    age: number
}

let teacher: Teacher = {id: 1, name: 'João', subjects: ['JavaScript', 'TypeScript']}
let student: Student = {id: 1, name: 'Beto', age: 16}
```

Tipos específicos também podem ser definidos com o comando **type**:

```ts
type Product = {
    id: number,
    name: string
}

function newProduct(product: Product) {
    return product
}

const novoProduto = newProduct({ id: 1, name:'mesa' })
```

Também é possível designar múltiplos tipos com o perador de OR e mesmo criar um novo tipo a partir de um outro já criado:

```ts
type Product = {
    id: number, 
    name: string
}

type SelectResponse = Product | null

function selectProducts():SelectedResponse {
    // requisicao na API, que pode voltar n produtos ou nada/null (return do tipo SelectedResponse)
    return product
}
```

Estender tipos criados com **type** é feito de maneira diferente, com o uso do operador de AND '&':

```ts
type Person = {
    id: number,
    name: string
}

type Teacher = Person & {
    subjects: string[]
}

let teacher: Teacher
teacher = {
    id: 1,
    name: 'joao',
    subjects: ['JS', 'TS']
}
```

**Diferenças entre interface e type:**

1. Interface permite sobrescrita, adicionando atributos ao recurso existente, enquanto um type já criado é imutável:

```ts
interface iPerson = { id: number, name: string }
interface iPerson = { age: number }

const pessoa: iPerson = {id: 1, name: 'joao', age: 30}         // interface Person agora tem 3 atributos


type tPerson =  { id: number, name: string }
type tPerson =  { age: number }                      // já reclama
```


**Asserção de tipos com *type*** é um recurso em que se diz ao TS que um determinado obj criado deve ter sua estrutura conforme
um type existente.

```ts
type UserResponse = {
    id: number, name: string
}

let userResponse = {} as UserResponse;           // o obj userResponse não tem valor, mas só recebe obj com 'id' e 'name'.
```

É **possível restringir valores** com o operador de OR:

```ts
type tSize = 'small' | 'medium' | 'large'
let size: tSize

size = 'large'
```

Outra possibilidade é atribuir de-paras com o recurso **enum**:

```ts
enum Profile {
    admin = 1, 
    client = 2,
    seller = 3
}

let profile: Profile.admin       // profile terá o valor 1
```


Também existem os **tipos genéricos** declarados com o comando **generic**. Quando se declara uma variável desse tipo,
ela pode assumir qualquer tipagem até o momento que se define o tipo desejado. É diferente, por exemplo, de uma tipagem com o 
operador de OR que ela pode receber um ou outro tipo. **Generic** recebe qualquer valor a princípio, mas depois se 
torna rígido, totalmente tipado.

```ts
// Com operador de pipe (OR)
function useState(){
    let state: number | string

    function get() {
        return state
    }

    function set(newValue: number | string) {
        state = newValue;
    }

    return {get, set}
}

let newVal = useState.set(30)



// com generic
function useState<T>(){
    let state: T

    function get() {
        return state
    }

    function set(newValue: T) {
        state = newValue;
    }

    return {get, set}
}

let newVal = useState<string>().set('Joao')
```

O *T* acima é uma convenção. Dentre as convenções:
1. T -> type
2. K -> key
3. V -> value
4. E -> element
5. S -> state


<h1>5. Utilitários em TypeScript</h1>

tipos utilitários são funções de tipo que ajudam a transformar e manipular tipos de maneira eficiente, simplificando o trabalho com tipos complexos. Eles ajudam a reduzir a duplicação de código e a manter a clareza dos tipos em grandes aplicações.

Aqui estão alguns dos tipos utilitários mais comuns em TypeScript:

1. Partial<T>
Transforma todas as propriedades de um tipo em opcionais.

```ts
interface User {
  id: number;
  name: string;
  email: string;
}

const updateUser: Partial<User> = {
  name: "Novo Nome"
};
```

2. Required<T>
Transforma todas as propriedades de um tipo em obrigatórias.

```ts
interface User {
  id?: number;
  name?: string;
}

const user: Required<User> = {
  id: 1,
  name: "Nome"
}; // Não pode omitir id ou name
```

3. Readonly<T>
Transforma todas as propriedades de um tipo em somente leitura.

```ts
interface User {
  id: number;
  name: string;
}

const user: Readonly<User> = {
  id: 1,
  name: "Nome"
};

user.name = "Novo Nome"; // Erro: proibição de alteração
```

4. Record<K, T>
Cria um tipo de objeto cujas chaves são de um tipo K e os valores são de um tipo T.

```ts
// com tipos primitivos
const permissions: Record<string, number[]> = {
  ids: [1, 2, 3, 4],
  users: ["Ana", "Beto", "Claudio", "Danilo"]
};

// com tipagens customizadas
type Profile = 'admin' | 'client' | 'seller'
const permissions: Record<Profile, number> = {
    admin: 1, 
    client: 2, 
} // chave só pode ser 'admin', 'client' ou 'seller'

// outro exemplo (com interfaces)
interface iUser {
    name: string 
    email: string
}
const users: Record<number, iUser> = {
    1: 'ana', 'ana.silva@email.com',
    2: 'beto', 'beto.conde@email.com',
    3: 'claudio', 'claudio.duarte@email.com',
}
```

1. Pick<T, K>
Constrói um tipo selecionando um subconjunto de propriedades de um tipo existente.

```ts
interface User {
  id: number;
  name: string;
  email: string;
}

type UserEmail = Pick<User, "email">;

const user: UserEmail = {
  email: "user@example.com"
};
```

6. Omit<T, K>
Constrói um tipo omitindo um subconjunto de propriedades de um tipo existente.

```ts
interface User {
  id: number;
  name: string;
  email: string;
}

type UserWithoutEmail = Omit<User, "email">;

const user: UserWithoutEmail = {
  id: 1,
  name: "Nome"
};
```

7. Exclude<T, U>
Cria um tipo que exclui os tipos presentes em U de T.

```ts
type A = "a" | "b" | "c";
type B = Exclude<A, "a">; // B é "b" | "c"
```

8. Extract<T, U>
Cria um tipo que extrai os tipos presentes em T que também estão em U.

```ts
type A = "a" | "b" | "c";
type B = Extract<A, "a" | "b">; // B é "a" | "b"
```