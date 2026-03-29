const mogngoose = require("mongoose");


async function connectdb() {
    try{
        await mogngoose.connect(process.env.MONGODB_URI);
        console.log("Database connected successfully");
    } catch(error) {
        console.log("Database connection failed");
        console.log(error);
        process.exit(1);
    }
    
}

module.exports = connectdb;