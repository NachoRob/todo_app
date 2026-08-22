import { pool } from "../database/connection.js";

export async function findAll() {
  const { rows } = await pool.query("SELECT * FROM todos");
  return rows;
}

export async function findById(id) {
  const consulta = `SELECT * FROM todos WHERE id = $1`;
  const { rows } = await pool.query(consulta, [id]);
  return rows[0];
}

export async function create(todo) {
  const consulta = `INSERT INTO todos (title, done) 
  VALUES ($1, $2)
  RETURNING *`;
  const { rows } = await pool.query(consulta, [todo.title, todo.done]);
  return rows[0];
}

export async function remove(id) {
  const consulta = `DELETE FROM todos WHERE id = $1 RETURNING *`;
  const { rows } = await pool.query(consulta, [id]);
  return rows[0];
}

export async function update(id) {
  const consulta = `UPDATE todos SET done = NOT done WHERE id = $1 RETURNING *`;
  const { rows } = await pool.query(consulta, [id]);
  return rows[0];
}
