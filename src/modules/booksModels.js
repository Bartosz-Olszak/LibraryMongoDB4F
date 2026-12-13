const {ObjectId} = require("mongodb");
const {getDB} = require("../data/connection");

async function getAllBooks(status, search) {
    const db = getDB();
    const filter = {};
    if (status) filter.status = status;
    const books = await db.collection("books")
    .find(filter).sort({ createdAt: -1}).toArray();
    if (!search) return books;
    return books.filter(book => book.title.toLowerCase().includes(search.toLowerCase()));
}

async function getBookById(id) {
    const db = getDB();
    return await db.collection("books")
    .findOne({ _id: new ObjectId(id)});
}

async function addBook(title, author, year, opis, status) {
    const db = getDB();
    await db.collection("books")
    .insertOne({title, author, year: year ? Number(year) : null, opis, status, createdAt: new Date()});
}

async function updateBook(id, title, author, year, opis, status) {
    const db = getDB();
    await db.collection("books").updateOne(
        { _id: new ObjectId(id)},
        {$set: {title, author, year: year ? Number(year) : null, opis, status}}
    )
}

async function deleteBook(id){
    const db = getDB();
    await db.collection("books")
    .deleteOne({ _id: new ObjectId(id)});
}

module.exports = {getAllBooks, getBookById, addBook, updateBook, deleteBook};
