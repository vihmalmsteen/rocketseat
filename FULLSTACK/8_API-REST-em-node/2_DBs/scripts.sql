-- criando tabela 'products':
CREATE TABLE IF NOT EXISTS products (
    id INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    product_name TEXT NOT NULL,
    price REAL NOT NULL,
    category TEXT NULL DEFAULT 'general'
);


-- alterando tabela 'products':
ALTER TABLE products ADD COLUMN quantity INTEGER NOT NULL;
ALTER TABLE products DROP COLUMN quantity;
ALTER TABLE products RENAME COLUMN product_name TO name;
ALTER TABLE products RENAME TO products2;
ALTER TABLE products2 RENAME TO products;

-- removendo tabela 'products':
DROP TABLE products;

-- inserindo dados:
INSERT INTO products (name, price, category) VALUES 
('mouse', 50.00, 'computers'),
('teclado', 75.80, 'computers'),
('sandalia', 12.60, 'clothes'),
('guarda-chuva', 8.10, 'others'),
('arroz', 2.00, 'food'),
('feijao', 2.10, 'food');

-- atualizando dados:
UPDATE products SET price = 100.00 WHERE id = 1;

-- removendo registros:
DELETE FROM products WHERE id = 1;

-- visualizando dados:
SELECT * FROM products;
SELECT name, price FROM products;
SELECT p.name, p.price FROM products as p;
SELECT 
  count(p.price) as 'qtd'
, avg(p.price) as 'precoMedio'
, sum(p.price) as 'total'
FROM products p
WHERE p.category not in ('computers', 'others')
GROUP BY p.category
;





-- criando tabela de 'sales':
CREATE TABLE IF NOT EXISTS sales (
    id INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    product_id INTEGER NOT NULL,
    quantity INTEGER NOT NULL,
    FOREIGN KEY (product_id) REFERENCES products(id)
);


-- inserindo dados:
INSERT INTO sales (product_id, quantity) VALUES 
(1, 2),
(2, 1),
(3, 1),
(4, 1),
(5, 1),
(6, 1);

-- visualizando dados:
SELECT * FROM sales;

-- joins:
SELECT 
  s.quantity
, p.name
, p.price
, p.category
FROM sales s
INNER JOIN products p ON s.product_id = p.id
;


-- criando tabela 'suppliers':
CREATE TABLE IF NOT EXISTS suppliers (
    id INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    product_id INTEGER UNIQUE NOT NULL,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT NOT NULL,
    FOREIGN KEY (product_id) REFERENCES products(id)
);

/*acima, o campo 'product_id' deve ser UNIQUE, ou seja, 
um produto pode ter apenas um fornecedor (1 pra 1)*/

