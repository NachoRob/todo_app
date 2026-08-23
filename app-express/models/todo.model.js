import { pool } from "../database/connection.js";
import format from "pg-format";

export const BASE_URL =
  process.env.NODE_ENV === "production"
    ? process.env.DOMAIN_URL_APP
    : `http://localhost:${process.env.PORT}`;

export async function findAll({
  limit = 5,
  normalizedOrder = "ASC",
  page = 1,
}) {
  const countQuery = "SELECT COUNT(*) FROM todos";
  const { rows: countResult } = await pool.query(countQuery);

  const total_rows = Number(countResult[0].count);
  const total_pages = Math.ceil(total_rows / limit);

  const query = "SELECT * FROM todos ORDER BY title %s LIMIT %s OFFSET %s";

  const offset = (page - 1) * limit;
  const formattedQuery = format(query, order, limit, offset);
  const { rows } = await pool.query(formattedQuery);

  const results = rows.map((row) => {
    return {
      ...row,
      href: `${BASE_URL}/todos/${row.id}`,
    };
  });
  return {
    results,
    total_pages,
    page,
    limit,
    next:
      total_pages <= page
        ? null
        : `${BASE_URL}/todos?limit=${limit}&page=${page + 1}`,
    previous:
      page <= 1 ? null : `${BASE_URL}/todos?limit=${limit}&page=${page - 1}`,
  };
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
