const fs = require("fs");
const path = require("path");

const envPath = path.resolve(__dirname, "../../../.env");
if (fs.existsSync(envPath) && typeof process.loadEnvFile === "function") {
    process.loadEnvFile(envPath);
}

function ensureDbName(uri, defaultDb = "bookworm") {
    try {
        const parsed = new URL(uri);
        if (!parsed.pathname || parsed.pathname === "/") {
            parsed.pathname = `/${defaultDb}`;
            return parsed.toString();
        }
    } catch (_) {
        // Giữ nguyên URI nếu không parse được
    }
    return uri;
}

const rawUri = (process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/bookworm").trim().replace(/^["']|["']$/g, "");

const config = {
    app: {
        port: process.env.PORT || 3000,
    },
    db: {
        uri: ensureDbName(rawUri, process.env.MONGODB_DB || "bookworm")
    }
};

module.exports = config;