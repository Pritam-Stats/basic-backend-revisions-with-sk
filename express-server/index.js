import express from "express";

const app = express();
// console.log(app);

let port = 3000;
app.listen(port, () => {
    console.log(`Listening on port http://localhost:${port}`)
});

app.use( (req, res, next) => {
    console.log("Server hits")

    // res.send("Control didn't go to next")
    next()
});

app.get("/", (req, res) => {
    res.send("<h3>Hello Pritam</h3> This is the root page")
})

app.get("/apple", (req, res) => {
    res.status(200).send("Apple page")
});
app.get("/orange", (req, res) => {
    res.status(200).send("orange page")
});
app.get("/mango", (req, res) => {
    res.status(200).send("mango page")
});


app.post("/", (req, res) => {
    res.status(200).send("its a post req to root.")
})



app.get("/search", (req, res) => {
    const {q} = req.query;

    if (!q) {
        return res.send("<h2>Noting searched</h2>")
    }
    res.send(`<h2>Search result for <i>${q}</i></h2>`);
})




app.get("/:username", (req,res) => {
    const {username} = req.params;
    const page = req.query.page ?? "1";
    res.status(200).send(`Welcome to the page of @${username} page-${page}`);
})





app.get("/*any", (req, res) => {
    res.status(404).send("<h1>404!!  You hit a wrong path</h1>")
});








// app.use( (req, res) => {
//     res.status(404).send("404!! its a wrong page.")
// });


