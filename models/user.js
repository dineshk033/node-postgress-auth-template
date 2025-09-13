const db = require("../db");

const createUser = async ({ name, username, email, password, image, bio }) => {
  const sql = `
INSERT INTO users (name, username, email, password, image, bio)
VALUES ($1,$2,$3,$4,$5,$6)
RETURNING id, name, username, email, image, bio, created_at;
`;
  const values = [name, username, email, password, image || null, bio || null];
  const res = await db.query(sql, values);
  return res.rows[0];
};

const findByEmail = async (email) => {
  const res = await db.query("SELECT * FROM users WHERE email = $1", [email]);
  return res.rows[0];
};

const findByUsername = async (username) => {
  const res = await db.query("SELECT * FROM users WHERE username = $1", [
    username,
  ]);
  return res.rows[0];
};

const findById = async (id) => {
  const res = await db.query(
    "SELECT id, name, username, email, image, bio, created_at FROM users WHERE id = $1",
    [id]
  );
  return res.rows[0];
};

module.exports = {
  createUser,
  findByEmail,
  findByUsername,
  findById,
};
