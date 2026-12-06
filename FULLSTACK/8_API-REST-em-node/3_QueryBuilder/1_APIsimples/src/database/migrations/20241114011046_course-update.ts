import type { Knex } from "knex";


export async function up(knex: Knex): Promise<void> {
    const columnExists = await knex.schema.hasColumn('courses', 'updated_at');    // true ou false
    if (!columnExists) {
        await knex.schema.alterTable('courses', (table) => {
            table.timestamp('updated_at').defaultTo(knex.fn.now());
        })
    }
}


export async function down(knex: Knex): Promise<void> {
}

