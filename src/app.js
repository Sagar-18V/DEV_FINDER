const express = require("express");

const app = express();

app.get("/route", (req, res) => {
    res.send("jknsdfng")
});

app.get("/", (req, res) => {
    res.send("dfgr")
});

app.listen(1000, () => {
    console.log("response")
}); 
