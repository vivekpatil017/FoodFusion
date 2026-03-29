const sellerModel = require("../models/seller.model");
const foodModel = require("../models/food.model");

async function getFoodItems(req, res) {
    const foodsellerId = req.params.id;

    try {
        // Fetching the profile since the frontend endpoints /api/seller/:id expect seller profile payload
        const seller = await sellerModel.findById(foodsellerId);
        
        if(!seller){
            return res.status(404).json({message: "Seller not found"});
        }

        // Fetching all associated food items (videos) for the profile grid
        const foodItems = await foodModel.find({ seller: foodsellerId });

        res.status(200).json({
            message: "Seller profile fetched successfully",
            seller,
            foodItems
        });
    } catch (error) {
        res.status(500).json({message: error.message});
    }
}

module.exports = {getFoodItems};