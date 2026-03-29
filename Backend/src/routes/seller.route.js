const express = require("express");
const sellerController = require("../controllers/seller.controller");
const authMiddleware = require("../middlewares/auth.middleware");


const app = express.Router();

app.get("/:id", sellerController.getFoodItems);

module.exports = app;