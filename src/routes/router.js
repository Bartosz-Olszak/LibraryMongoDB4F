const express = require("express");
const router = express.Router();
const booksController = require("../controllers/booksControllers");

router.get("/", booksController.getAll);
router.get("/books/new", booksController.getAddForm);
router.post("/books/new", booksController.postAdd);
router.get("/books/:id", booksController.getOne);
router.get("/books/:id/edit", booksController.getEditForm);
router.post("/books/:id/edit", booksController.postEdit);
router.post("/books/:id/delete", booksController.deleteBook);

module.exports = router;
