import { pool } from "../config/db.js";

export const getAllNotesModel = async () => {
  const result = await pool.query("SELECT * FROM notes ORDER BY id DESC");
  return result.rows;
};

export const getNoteByIdModel = async (id) => {
    const query = 'SELECT * FROM notes WHERE id = $1 LIMIT 1'
    const result = await pool.query(query, [id])
    
  return result.rows[0];
};