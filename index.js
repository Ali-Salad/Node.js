const express = require("express");
const app = express();
app.use(express.json());

let books = [
    { id: 1, title: "how change happens", author: "duncan green" },
    { id: 2, title: "Deep Work", author: "Cal Newport" },
    { id: 3, title: "This is marketing", author: "seth godin" },
    { id: 4, title: "never split the difference", author: "chris voss" },
    { id: 5, title: "princes and thieves", author: "matthew cole" },
    { id: 6, title: "الماجريات", author: "إبراهيم عمر السكران" },
    { id: 7, title: "الخلافات السياسية بين الصحابة", author: "محمد مختار الشنقيطي" },
    { id: 8, title: "مفتاح دار السعادة", author: "ابن قيم الجوزية" },
    { id: 9, title: "America made me a black man", author: "boyah j. farah" },
    { id: 10, title: "hawaale warran", author: "hadraawi" }
];
let nextId = 11;

const findBook = id => books.find(b => b.id === Number(id));
const isText = value => typeof value === "string" && value.trim() !== "";

app.get("/books", (req, res) => res.json(books));

// keep above /books/:id
app.get("/books/search", (req, res) => {
    const { author } = req.query;
    if (!isText(author)) return res.status(400).json({ error: "author is required" });

    const term = author.toLowerCase();
    res.json(books.filter(b => b.author.toLowerCase().includes(term)));
});

app.get("/books/:id", (req, res) => {
    const book = findBook(req.params.id);
    if (!book) return res.status(404).json({ error: "book not found" });
    res.json(book);
});

app.post("/books", (req, res) => {
    const { title, author } = req.body || {};
    if (!isText(title) || !isText(author)) {
        return res.status(400).json({ error: "title and author are required" });
    }

    const book = { id: nextId++, title, author };
    books.push(book);
    res.status(201).json(book);
});

app.put("/books/:id", (req, res) => {
    const book = findBook(req.params.id);
    if (!book) return res.status(404).json({ error: "book not found" });

    const { title } = req.body || {};
    if (!isText(title)) return res.status(400).json({ error: "title is required" });

    book.title = title;
    res.json(book);
});

app.delete("/books/:id", (req, res) => {
    const index = books.findIndex(b => b.id === Number(req.params.id));
    if (index === -1) {
        return res.status(404).json({ error: `no book with id ${req.params.id}` });
    }



    app.delete("/books/:id", (req, res) => {
        const index = books.findIndex(b => b.id === Number(req.params.id));
        if (index === -1) return res.status(404).send(`Book ${req.params.id} not found`);

        books.splice(index, 1);
        res.send(`Book ${req.params.id} deleted`);
    });
});

app.listen(3000, (error) => {
    if (error) throw error;
    console.log("server is running at http://localhost:3000");
});