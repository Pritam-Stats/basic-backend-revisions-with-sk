import express from "express";


const app = express();

app.set("view engine", "ejs");

app.get("/", (req, res) => {
    res.render("home");     //render automatically look for the views dir
})


app.get("/rolldice", (req, res) => {
    let diceVal = Math.floor(Math.random() * 6) + 1;
    res.render("rollDice", { num: diceVal });
})

import data from "./data.json" with {type: "json"}

app.get("/ig/:user", (req, res) => {

    let {user} = req.params;
    const userData = data[user];
    if (userData) {
        res.render("insta", { user, userData })
    } else {
        res.render("error")
    }

  
})



app.listen(3000, () => {
    console.log("Server running")
})

