const path = require("path")

const sqlite = require("sqlite")
const sqlite3 = require("sqlite3")


/**
 * Establishes a connection to the SQLite database, creating the file if it
 * doesn't exist. The database file is located in the root directory of the
 * project.
 *
 * @returns {Promise<sqlite3.Database>} A promise that resolves to the database
 * connection.
 */
async function sqliteConnection() {
  const database = await sqlite.open({
    filename: path.resolve(__dirname, "..", "database.db"),
    driver: sqlite3.Database
  })
  return database
}


module.exports = sqliteConnection

