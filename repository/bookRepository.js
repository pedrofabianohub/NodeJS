const { uid } = require("uid");
const pool = require("../config/db");

const getAllBooks = async () => {
  const [rows] = await pool.promise().query("SELECT * FROM books");
  return rows;
};

const getBookById = async (id) => {
  const [rows] = await pool
    .promise()
    .query("SELECT * FROM books WHERE id = ?", [id]);
  return rows[0];
};

const createBook = async (book) => {
  const { title, pages } = book;
  const db = pool.promise();
  const [columns] = await db.query(
    "SHOW COLUMNS FROM books WHERE Field = 'id'",
  );
  const idColumn = columns[0];

  if (idColumn && idColumn.Type.toLowerCase().startsWith("int")) {
    const [result] = await db.query(
      "INSERT INTO books (title, pages) VALUES (?, ?)",
      [title, pages],
    );
    return { id: result.insertId, title, pages };
  }

  const id = uid();
  await db.query("INSERT INTO books (id, title, pages) VALUES (?, ?, ?)", [
    id,
    title,
    pages,
  ]);
  return { id, title, pages };
};

const updateBook = async (id, book) => {
  const { title, pages } = book;
  const [result] = await pool
    .promise()
    .query("UPDATE books SET title = ?, pages = ? WHERE id = ?", [
      title,
      pages,
      id,
    ]);
  if (result.affectedRows === 0) return null;
  return getBookById(id);
};

const deleteBook = async (id) => {
  const [result] = await pool
    .promise()
    .query("DELETE FROM books WHERE id = ?", [id]);
  return result.affectedRows > 0;
};

module.exports = {
  getAllBooks,
  getBookById,
  createBook,
  updateBook,
  deleteBook,
};
