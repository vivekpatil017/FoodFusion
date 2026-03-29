const express = require("express");
const authRoute = require("./routes/auth.route");
const cookieParser = require("cookie-parser");
const foodRoute = require("./routes/food.route");
const cors = require("cors");
const sellerRoute = require("./routes/seller.route");

const app = express();
app.use(cookieParser());
app.use(express.json());
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));


app.use("/api/auth", authRoute);

app.use("/api/food", foodRoute);

app.use("/api/seller", sellerRoute);



module.exports = app;