const express = require('express');
const app = express();

const PORT = 3000;

const books = [{id: 1, title: "The Great Gatsby", author: "F. Scott Fitzgerald", price: 10}, {
    id: 2,
    title: "1984",
    author: "George Orwell",
    price: 15
}, {id: 3, title: "To Kill a Mockingbird", author: "HarperLee", price: 12}, {
    id: 4,
    title: "Moby Dick",
    author: "Herman Melville",
    price: 20
}, {id: 5, title: "Pride and Prejudice", author: "Jane Austen", price: 8}];

app.get('/', (req, res) => {
    res.send('მოგესალმებით წიგნების მაღაზიაში!');
});

app.get('/api/books', (req, res) => {
    const maxPrice = +req.query.maxPrice
    const filteredArr = books.filter((book) => book.price <= maxPrice)
    res.json(filteredArr)
})

app.get('/api/books/:id', (req, res) => {
    const currentBookId = +req.params.id;
    console.log(currentBookId);
    const foundBookObj = books.filter((book) => currentBookId === book.id)
    const bookId = books.find((book) => currentBookId === book.id)
    if (!bookId) {
        res.status(404).send("წიგნი ვერ მოიძებნა");
    }

    res.json(foundBookObj)
})

app.listen(PORT, () => {
    console.log(`Server is running on port 3000: http://localhost:${PORT}`);
});
