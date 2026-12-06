// npm install mysql2 dotenv
// const mysql = require('mysql2');
// Credenciais em .env (veja .env.example na raiz do repositório)

import 'dotenv/config'
import mysql from 'mysql2'

const connection = mysql.createConnection({
    host: process.env.MYSQL_HOST ?? 'localhost',
    user: process.env.MYSQL_USER ?? 'root',
    password: process.env.MYSQL_PASSWORD,
    database: process.env.MYSQL_DATABASE ?? 'lojinha'
});

connection.connect((err) => {
    if (err) throw err;
    console.log('Conectado ao banco de dados MySQL!');
});

const selectQuery = 'show tables;';

connection.query(selectQuery, (err, results) => {
    if (err) throw err;
    console.log(results);
});