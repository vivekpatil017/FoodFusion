const foodModel = require("../models/food.model");
const storageService = require("../services/storage.service");
const likeModel = require("../models/likes.model");
const saveModel = require("../models/save.model");
const { v4: uuid } = require("uuid");

async function createFood(req, res) {
    try {
        if (!req.file) {
            return res.status(400).json({ message: "Video file is required" });
        }

        const fileUploadResult = await storageService.uploadFile(req.file.buffer, uuid());

        const foodItem = await foodModel.create({
            name: req.body.name,
            description: req.body.description,
            video: fileUploadResult.url,
            seller: req.seller._id
        });

        res.status(201).json({ message: "Food created successfully", food: foodItem });
    } catch (error) {
        console.error("Error creating food:", error);
        res.status(500).json({ message: error.message || "Internal server error" });
    }
}

async function getFoodItems(req, res) {
    const foodItems = await foodModel.find({}).populate("seller");
    res.status(200).json({
        message: "Food items fetched successfully",
        foodItems
    });
} 


async function likeFood(req, res) {
    const { foodId } = req.body;
    const user = req.user;

    const isAlreadyLiked = await likeModel.findOne({
        food: foodId,
        user: user._id
    });

    if(isAlreadyLiked) {
        await likeModel.deleteOne({food: foodId, user: user._id});

        await foodModel.findByIdAndUpdate(foodId, {
            $inc: {likesCount: -1}
        });

        res.status(200).json({message: "Food unliked successfully", like: false});
    } else {
        await likeModel.create({food: foodId, user: user._id});

        await foodModel.findByIdAndUpdate(foodId, {
            $inc: {likesCount: 1}
        });

        res.status(200).json({message: "Food liked successfully", like: true});
    }
    
}

async function saveFood(req, res) {
    const { foodId } = req.body;
    const user = req.user;

    const isAlreadySaved = await saveModel.findOne({
        food: foodId,
        user: user._id
    });

    if(isAlreadySaved) {
        await saveModel.deleteOne({food: foodId, user: user._id});
        res.status(200).json({message: "Food unsaved successfully"});
    } else {
        await saveModel.create({food: foodId, user: user._id});
        res.status(200).json({message: "Food saved successfully"});
    }
}


module.exports = {createFood, getFoodItems, likeFood, saveFood};  