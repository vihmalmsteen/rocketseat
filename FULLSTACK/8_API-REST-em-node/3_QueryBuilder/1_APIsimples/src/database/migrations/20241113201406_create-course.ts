import type { Knex } from "knex";

// envia comandos SQL para o DB (create)
export async function up(knex: Knex): Promise<void> {
    await knex.schema.createTableIfNotExists('courses', (table) => {
        table.increments('id').primary();
        table.text('name').notNullable();
        table.string('description').notNullable();
        table.timestamp('created_at').defaultTo(knex.fn.now());
    })
}''


// desfaz o que foi feito no up (delete)
export async function down(knex: Knex): Promise<void> {
    // await knex.schema.dropTable('courses');
}

