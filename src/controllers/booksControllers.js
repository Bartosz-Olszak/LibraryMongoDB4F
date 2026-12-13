const booksModel = require("../modules/booksModels");

async function getAll(req, res) {
    const {status, search} = req.query;
    const books = await booksModel.getAllBooks(status, search);
    res.render("pages/index", {books, status, search});
}

async function getOne(req, res) {
    const book = await booksModel.getBookById(req.params.id);
    res.render("pages/show", {book});
}

function getAddForm(req,res){
    res.render("pages/new");
}

async function postAdd(req, res) {
    const {title, author, year, opis, status} = req.body;
    await booksModel.addBook(title, author, year, opis, status);
    res.redirect("/");
}

async function getEditForm(req, res){
    const book = await booksModel.getBookById(req.params.id);
    res.render("pages/edit", {book});
}

async function postEdit(req, res){
    const {title, author, year, opis, status} = req.body;
    await booksModel.updateBook(req.params.id, title, author, year, opis, status);
    res.redirect("/");
}

async function deleteBook(req,res) {
    await booksModel.deleteBook(req.params.id);
    res.redirect("/")
}

module.exports = {
    getAll, getOne, getAddForm, postAdd, getEditForm, postEdit, deleteBook
};
