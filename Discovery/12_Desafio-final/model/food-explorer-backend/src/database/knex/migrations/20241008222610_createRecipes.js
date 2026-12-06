exports.up = knex => knex.schema.createTable("recipes", table => {
    table.increments("id")
    table.text("name").notNullable()
    table.text("description")
    table.text("category")
    table.decimal("price", 10, 2).notNullable()
    table.text("image")
    table.integer("created_by").references("id").inTable("users")
    table.integer("updated_by").references("id").inTable("users")
    table.timestamp("created_at").defaultTo(knex.fn.now())
    table.timestamp("updated_at").defaultTo(knex.fn.now())
});

exports.down = knex => knex.schema.dropTable("recipes");
