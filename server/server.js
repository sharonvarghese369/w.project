import express from "express"

const app = express();

app.use(express.static('./public'))
app.get('/', (req, res) => {
    res.send("index page ")
})



app.listen(3004, () => {
    console.log("server started at http://localhost:3004/");
})