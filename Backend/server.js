require("dotenv").config();
const connectdb = require("./src/db/connectdb");
const app = require("./src/app");
const dns = require("dns");
dns.setServers(["[1.1.1.1]", "[8.8.8.8]"]);


connectdb();

app.listen(process.env.PORT, () => {
    console.log(`Server is running on port ${process.env.PORT}`);
})