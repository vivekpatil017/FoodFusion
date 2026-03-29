const mongoose = require("mongoose");

const foodSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "Food name is required"]
    },
    video: {
        type: String,
        required: [true, "video is required"]
    },
    description: {
        type: String,
    },
    seller: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "seller",
    },
    likesCount: {
        type: Number,
        default: 0
    }
      
})

const foodModel = mongoose.model("food", foodSchema);

module.exports = foodModel;