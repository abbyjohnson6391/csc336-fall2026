import express from "express";

const app = express();

app.use(express.static("public"));

app.get("/count", (req, res) => {

    count ++;

    res.json(count);

});

