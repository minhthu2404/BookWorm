const fs = require("fs");
const path = require("path");

const envPath = path.resolve(__dirname, "../../../.env");
if (fs.existsSync(envPath) && typeof process.loadEnvFile === "function") {
    process.loadEnvFile(envPath);
}

const config = {
    app: {
        port: process.env.PORT || 3000,
    },
    db: {
        uri: rawUri,
    }
};

const rawUri = (process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/bookworm").trim().replace(/^["']|["']$/g, "");

module.exports = config;