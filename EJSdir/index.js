import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";
const __dirname = path.dirname(fileURLToPath(import.meta.url));

// console.log(fileURLToPath(import.meta.url))  //present file
// console.log(path.dirname(fileURLToPath(import.meta.url)))    #present folder

// console.log(path.join(__dirname, "/views"));

const app = express();

app.use(express.static(path.join(__dirname, "/public/css")))

app.use(express.static(path.join(path.dirname(fileURLToPath(import.meta.url)), "/public/js")))


app.set("view engine", "ejs");

app.set("views", path.join(__dirname, "/views"))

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

