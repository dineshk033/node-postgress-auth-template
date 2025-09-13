const { Pool } = require("pg");
const dotenv = require("dotenv");
dotenv.config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  // If you're using self-signed or special SSL, configure here.
});

module.exports = {
  query: (text, params) => pool.query(text, params),
  pool,
};
