const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());

// Simple in-memory book data
let books = [
    { id: 1, name: "C Programming" },
    { id: 2, name: "Java Basics" }
];

// Home route
app.get('/', (req, res) => {
    res.send('Simple Book Record API Running');
});

// Get all books
app.get('/books', (req, res) => {
    res.json(books);
});

// Add a new book
app.post('/books', (req, res) => {
    const newBook = {
        id: books.length + 1,
        name: req.body.name
    };
    books.push(newBook);
    res.json(newBook);
});

// Delete a book
app.delete('/books/:id', (req, res) => {
    books = books.filter(book => book.id != req.params.id);
    res.send('Book deleted successfully');
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});

