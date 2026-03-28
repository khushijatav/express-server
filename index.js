const express = require('express');

//instance of express
const server = express();
//quote data
const quoteData = {
    "quotes": [
        { "id": 1,
             "quote": "Your heart is the size of an ocean. Go find yourself in its hidden depths.",
              "author": "Rumi" },
        { "id": 2, 
            "quote": "The Bay of Bengal is hit frequently by cyclones. The months of November and May, in particular, are dangerous in this regard.",
             "author": "Abdul Kalam" },
        { "id": 3, 
            "quote": "Thinking is the capital, Enterprise is the way, Hard Work is the solution.", 
            "author": "Abdul Kalam" },
        { "id": 4,
             "quote": "If You Can'T Make It Good, At Least Make It Look Good.",
              "author": "Bill Gates" },
        { "id": 5,
             "quote": "Heart be brave. If you cannot be brave, just go. Love's glory is not a small thing.",
              "author": "Rumi" }
    ],
    "total": 1454,
    "skip": 0,
    "limit": 5
};

function serverBasePath(req, res) {
    res.send("welcome to express server");
}
//creating a route
server.get("/", serverBasePath)
server.get("/health", (req, res) => {
    res.send("<h1 style='color: green;'>server is healthy</h1>");
})
server.get("/quotes", (req, res) => {
    res.end(JSON.stringify(quoteData));
})
server.get("/add-quote", (req, res) => {
    res.send("add quote page");
})

const PORT = "8080";
//listening to the port

server.listen(PORT, () => {
    console.log(`express server is running on port ${PORT}`);
})
