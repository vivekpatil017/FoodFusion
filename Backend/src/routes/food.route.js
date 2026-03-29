const express = require("express");
const foodController = require("../controllers/food.controller");
const authMiddleware = require("../middlewares/auth.middleware");
const multer = require("multer");

const router = express.Router();

const upload = multer({storage: multer.memoryStorage(),

});

router.post("/", authMiddleware.authMiddleware, upload.single("video"), foodController.createFood);

router.get("/", authMiddleware.authMiddleware,foodController.getFoodItems);

router.post("/like", authMiddleware.authuserMiddleware, foodController.likeFood);

router.post("/save", authMiddleware.authuserMiddleware, foodController.saveFood);


module.exports = router;