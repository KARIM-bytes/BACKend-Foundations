const express = require('express');
const app = express();
const port = 5000;
 app.get("/hello", (req, res) => {
    res.send("Hello, API!");
});

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});