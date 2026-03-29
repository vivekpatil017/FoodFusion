const express = require("express");
const authController = require("../controllers/auth.controller");
const route = express.Router();


// User routes
route.post("/user/register", authController.registerUser);
route.post("/user/login", authController.loginUser);
route.get("/user/logout", authController.logoutUser);


// Seller routes
route.post("/seller/register", authController.registerSeller);
route.post("/seller/login", authController.loginSeller);
route.get("/seller/logout", authController.logoutSeller);

module.exports = route;