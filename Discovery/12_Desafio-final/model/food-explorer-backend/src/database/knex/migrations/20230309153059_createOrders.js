exports.up = knex => knex.schema.createTable("order", table => {
table.increments("id");  
table.text("status");
table.decimal("price", 10, 2).notNullable();
table.text("payment_method");
table.integer("created_by").references("id").inTable("users");
table.timestamp("created_at").defaultTo(knex.fn.now());
});

exports.down = knex => knex.schema.dropTable("orders");
