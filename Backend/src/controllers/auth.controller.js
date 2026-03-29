const userModel = require("../models/user.model");
const sellerModel = require("../models/seller.model");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

// User Controllers
async function registerUser(req, res) {
    try {
        const {fullName, email, password} = req.body

        if(!fullName || !email || !password) {
            res.status(400).json({
                message: "register error: All fields are required",
            });
        }

        const isUserAlreadyExist = await userModel.findOne({email});
        if(isUserAlreadyExist) {
            res.status(400).json({
                message: "register error: User already exists",
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await userModel.create({
            fullName,
            email,
            password: hashedPassword
        });

        const token = jwt.sign({id: user._id}, process.env.JWT_SECRET, {expiresIn: "3d"});
        res.cookie("token", token)


        res.status(201).json({
            message: "User registered successfully",
            user: {
                _id: user._id,
                fullName: user.fullName,
                email: user.email,
            },
            token
        });


    } catch(error) {
        console.log(error);
        res.status(500).json({message: "register error: Internal request server error"});
    }
}
async function loginUser(req, res) {
    try {
        const {email, password} = req.body;

        if(!email || !password) {
            res.status(400).json({
                message: "login error: All fields are required",
            });
        }

        const user = await userModel.findOne({email}).select("+password");
        if(!user) {
            res.status(400).json({
                message: "login error: User not found",
            });
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);
        if(!isPasswordValid) {
            res.status(400).json({
                message: "login error: Invalid password",
            });
        }

        const token = jwt.sign({id: user._id}, process.env.JWT_SECRET, {expiresIn: "3d"});
        res.cookie("token", token)


        res.status(200).json({
            message: "User logged in successfully",
            user: {
                _id: user._id,
                fullName: user.fullName,
                email: user.email,
            },
            token
        });


    } catch(error) {
        console.log(error);
        res.status(500).json({message: "login error: Internal request server error"});
    }
}
function logoutUser(req, res) {
    try {
        res.clearCookie("token");
        res.status(200).json({
            message: "User logged out successfully",
        });
    } catch(error) {
        console.log(error);
        res.status(500).json({message: "logout error: Internal request server error"});
    }
}



// Seller Controllers
async function registerSeller(req, res) {
    try {
        const {fullName, email, password, phone, address, contactName} = req.body;

        if(!fullName || !email || !password || !phone || !address || !contactName) {
            return res.status(400).json({
                message: "register error: All fields are required",
            });
        }

        const isSellerAlreadyExist = await sellerModel.findOne({email});
        if(isSellerAlreadyExist) {
            return res.status(400).json({
                message: "register error: Seller already exists",
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const seller = await sellerModel.create({
            fullName,
            email,
            password:hashedPassword,
            phone,
            address,
            contactName
        });

        const token = jwt.sign({id: seller._id}, process.env.JWT_SECRET, {expiresIn: "3d"});
        res.cookie("token", token)


        res.status(201).json({
            message: "Seller registered successfully",
            seller: {
                _id: seller._id,
                fullName: seller.fullName,
                email: seller.email,
                phone: seller.phone,
                address: seller.address,
                contactName: seller.contactName
            },
            token
        });


    } catch(error) {
        console.log(error);
        res.status(500).json({message: "register error: Internal request server error"});
    }
}
async function loginSeller(req, res) {
    try {
        const {email, password} = req.body;

        if(!email || !password) {
            return res.status(400).json({
                message: "login error: All fields are required",
            });
        }

        const seller = await sellerModel.findOne({email}).select("+password");
        if(!seller) {
            return res.status(400).json({
                message: "login error: Seller not found",
            });
        }

        const isPasswordValid = await bcrypt.compare(password, seller.password);
        if(!isPasswordValid) {
            return res.status(400).json({
                message: "login error: Invalid password",
            });
        }

        const token = jwt.sign({id: seller._id}, process.env.JWT_SECRET, {expiresIn: "3d"});
        res.cookie("token", token)


        res.status(200).json({
            message: "Seller logged in successfully",
            seller: {
                _id: seller._id,
                fullName: seller.fullName,
                email: seller.email,
            },
            token
        });


    } catch(error) {
        console.log(error);
        res.status(500).json({message: "login error: Internal request server error"});
    }
}
function logoutSeller(req, res) {
    try {
        res.clearCookie("token");
        res.status(200).json({
            message: "Seller logged out successfully",
        });
    } catch(error) {
        console.log(error);
        res.status(500).json({message: "logout error: Internal request server error"});
    }
}
module.exports = {registerUser, loginUser, logoutUser, registerSeller, loginSeller, logoutSeller};