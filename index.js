const express = require("express")
const cookieParser = require("cookie-parser")
require("dotenv").config();

const cors = require('cors');
const app = express();

app.use(cors({
    origin: 'http://localhost:3000',
    credentials: true,
}));
const port = 5000;

app.use(express.json());
app.use(express.static("./public"));

app.use(cookieParser())

const userRouter = require("./routes/userRoutes")
app.use("/api", userRouter)

const postRouter = require("./routes/postRoutes")
app.use("/api", postRouter)

app.listen(port, () => {
    console.log(`Listening on localhost:${port}`);
})