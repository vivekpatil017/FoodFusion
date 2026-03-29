const sellerModel = require("../models/seller.model");
const userModel = require("../models/user.model");
const jwt = require("jsonwebtoken");


async function authMiddleware(req, res, next) {
    
        const token = req.cookies.token;
        if(!token) {
            return res.status(401).json({message: "please login first"});
        }
    try {
        
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const seller = await sellerModel.findById(decoded.id);
        req.seller = seller;
        next(); 

    } catch (error) {
        console.log(error);
        res.status(401).json({message: "Invalid token"});
    }
}

async function authuserMiddleware(req, res, next) {
    
        const token = req.cookies.token;
        if(!token) {
            return res.status(401).json({message: "please login first"});
        }
    try {
        
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const user = await userModel.findById(decoded.id);
        req.user = user;
        next(); 

    } catch (error) {
        console.log(error);
        res.status(401).json({message: "Invalid token"});
    }
}

module.exports = {authMiddleware, authuserMiddleware};