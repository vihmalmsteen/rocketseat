exports.up = knex => knex.schema.createTable("recipeItems", table => {
  table.increments("id")
  table.text("name").notNullable()
  table.integer("recipeId").references("id").inTable("dishes").onDelete("CASCADE")
  table.integer("createdBy").references("id").inTable("users")
  table.timestamp("createdAt").defaultTo(knex.fn.now())
});

exports.down = knex => knex.schema.dropTable("recipeItems")

