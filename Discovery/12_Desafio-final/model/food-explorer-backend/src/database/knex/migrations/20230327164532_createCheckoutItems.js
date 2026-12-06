exports.up = knex => knex.schema.createTable("checkoutItems", table => {
  table.increments("id")
  table.integer("recipeId").references("id").inTable("recipes")
  table.integer("checkoutId").references("id").inTable("checkouts").onDelete("CASCADE")
  table.integer("quantity").notNullable()
  table.text("name").notNullable()
});

exports.down = knex => knex.schema.dropTable("checkoutItems")
