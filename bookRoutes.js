const express = require('express');
const router = express.Router();

/* ================================
   Book Schema (Logical)
================================ */
function Book(title, author, category, publishedYear, availableCopies) {
    if (availableCopies < 0) {
        throw new Error("Negative stock not allowed");
    }
    this.title = title;
    this.author = author;
    this.category = category;
    this.publishedYear = publishedYear;
    this.availableCopies = availableCopies;
}

/* ================================
   Book Model (In-memory collection)
================================ */
let books = [
    new Book("Clean Code", "Robert Martin", "Programming", 2008, 5),
    new Book("You Don't Know JS", "Kyle Simpson", "Programming", 2016, 7),
    new Book("Atomic Habits", "James Clear", "Self-Help", 2018, 10),
    new Book("Deep Learning", "Ian Goodfellow", "AI", 2017, 3),
    new Book("Python Crash Course", "Eric Matthes", "Programming", 2019, 6),
    new Book("Data Science Handbook", "Jake VanderPlas", "Data Science", 2015, 0),
    new Book("Algorithms", "Thomas Cormen", "Computer Science", 2009, 4)
];

/* ================================
   READ Operations
================================ */

// Get all books
router.get('/', (req, res) => {
    res.json(books);
});

// Books by category
router.get('/category/:category', (req, res) => {
    const result = books.filter(b => b.category === req.params.category);
    res.json(result);
});

// Books after year 2015
router.get('/after/:year', (req, res) => {
    const year = parseInt(req.params.year);
    res.json(books.filter(b => b.publishedYear > year));
});

/* ================================
   CREATE
================================ */
router.post('/', (req, res) => {
    try {
        const { title, author, category, publishedYear, availableCopies } = req.body;
        const book = new Book(title, author, category, publishedYear, availableCopies);
        books.push(book);

        res.status(201).json({
            message: "Book added successfully",
            books
        });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

/* ================================
   UPDATE
================================ */

// Increase / decrease copies
router.put('/copies/:title', (req, res) => {
    const { change } = req.body;
    const book = books.find(b => b.title === req.params.title);

    if (!book) {
        return res.status(404).json({ error: "Book not found" });
    }

    if (book.availableCopies + change < 0) {
        return res.status(400).json({ error: "Negative stock prevention" });
    }

    book.availableCopies += change;
    res.json({ message: "Copies updated", book });
});

// Change category
router.put('/category/:title', (req, res) => {
    const book = books.find(b => b.title === req.params.title);

    if (!book) {
        return res.status(404).json({ error: "Invalid update" });
    }

    book.category = req.body.category;
    res.json({ message: "Category updated", book });
});

/* ================================
   DELETE
================================ */
router.delete('/:title', (req, res) => {
    const index = books.findIndex(b => b.title === req.params.title);

    if (index === -1) {
        return res.status(404).json({ error: "Book not found" });
    }

    if (books[index].availableCopies === 0) {
        books.splice(index, 1);
        return res.json({ message: "Book deleted (copies = 0)", books });
    }

    res.status(400).json({ error: "Cannot delete book with available copies" });
});

module.exports = router;
