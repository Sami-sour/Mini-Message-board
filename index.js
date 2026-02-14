const express = require("express");
const path = require("path");
const app = express()
const PORT = 8005;

//Middleware
app.use(express.urlencoded({extended: true}))
app.use(express.static("public"));

//Router
const routers = require("./routes/messages");
app.use("/", routers)


//views
app.set("view engine", "ejs");
app.set("views", path.resolve("./views"));


//PORT
app.listen(PORT, () => console.log(`Server Started at PORT:  ${PORT}`));