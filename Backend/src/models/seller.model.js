const mongoose = require("mongoose");

const sellerSchema = new mongoose.Schema({
    fullName: {
        type: String,
        required: [true, "Full name is required"],
    },
    contactName: {
        type: String,
        required: [true, "Contact name is required"],
    },
    phone: {
        type: String,
        required: [true, "Phone number is required"]  
    },
    address: {
        type: String,
        required: [true, "Address is required"]
    },
    email: {
        type: String,
        required: [true, "Email is required"],
        unique: [true, "Email already exists"]
    },
    password: {
        type: String,
        required: [true, "Password is required"],
        select: false
    },
    
}, {timestamps: true});

const sellerModel = mongoose.model("seller", sellerSchema);

module.exports = sellerModel;