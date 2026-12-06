export default {
    client: "sqlite3",                             // driver de conexão
    connection: {
        filename: "./src/database/database.db",    // caminho do banco
    },
    migrations: {
        directory: "./src/database/migrations",    // aonde ficarão as migrations
        extensions: "ts"                           // extensão das migrations (por default são .js)
    },
    seeds: {
        directory: "./src/database/seeds",         // aonde ficarão as seeds
        extensions: "ts"                           // extensão das seeds (por default são .js)
    },
    useNullAsDefault: true,                        // recomendação por questões de compatibilidade de null, undefined, etc.
    pool: {
        afterCreate: (conn: any, cb: any) => {
            conn.run("PRAGMA foreign_keys = ON");
            cb();
        }
    }
};

