const express = require("express");
const { connection } = require("./Config/db");
const { userRoute } = require("./Routes/user.route.js");
const cors = require("cors")


//config
const port = process.env.PORT;
const app = express();

//middlewares
app.use(express.json());
app.use(cors())
app.get("/", (req, res) => {
    res.send("Home Page")
})

//Route
app.use("/user", userRoute)

app.listen(port, async () => {
    try {
        await connection;
        console.log("Connected to DataBase")
       
    } catch (error) {
        console.log("Not connected to database")
        connection.catch(err => console.error("MongoDB connection error:", err));

    }
     console.log(`Server is Running on port : ${port}`)

})