const {
  getAllBooks,
  getBookById,
  createBook,
  updateBook,
  deleteBook,
} = require("../repository/bookRepository");

const bookController = (router) => {
  router.get("/books", async (req, res) => {
    try {
      const books = await getAllBooks();
      res.json(books);
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Erro ao acessar o banco" });
    }
  });

  router.get("/books/:id", async (req, res) => {
    const { id } = req.params;
    try {
      const book = await getBookById(id);
      if (!book) {
        return res.status(404).json({ message: "Livro não encontrado" });
      }
      res.json(book);
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Erro ao acessar o banco" });
    }
  });

  router.post("/books", async (req, res) => {
    const { title, pages } = req.body;
    if (
      typeof title !== "string" ||
      title.trim() === "" ||
      pages === undefined ||
      pages === null
    ) {
      return res
        .status(400)
        .json({ message: "Título e número de páginas são obrigatórios" });
    }
    if (!Number.isInteger(Number(pages)) || Number(pages) <= 0) {
      return res
        .status(400)
        .json({ message: "O número de páginas deve ser um inteiro positivo" });
    }

    try {
      const newBook = await createBook({
        title: title.trim(),
        pages: Number(pages),
      });
      res.status(201).json(newBook);
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Erro ao acessar o banco" });
    }
  });

  router.put("/books/:id", async (req, res) => {
    const { id } = req.params;
    const { title, pages } = req.body;

    if (
      typeof title !== "string" ||
      title.trim() === "" ||
      pages === undefined ||
      pages === null
    ) {
      return res
        .status(400)
        .json({ message: "Título e número de páginas são obrigatórios" });
    }
    if (!Number.isInteger(Number(pages)) || Number(pages) <= 0) {
      return res
        .status(400)
        .json({ message: "O número de páginas deve ser um inteiro positivo" });
    }

    try {
      const updated = await updateBook(id, {
        title: title.trim(),
        pages: Number(pages),
      });
      if (!updated) {
        return res.status(404).json({ message: "Livro não encontrado" });
      }
      res.json(updated);
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Erro ao acessar o banco" });
    }
  });

  router.delete("/books/:id", async (req, res) => {
    const { id } = req.params;
    try {
      const deleted = await deleteBook(id);
      if (!deleted) {
        return res.status(404).json({ message: "Livro não encontrado" });
      }
      res.status(204).send();
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Erro ao acessar o banco" });
    }
  });
};

module.exports = bookController;
