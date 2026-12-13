let app;
let loadError;

try {
    app = require("../server/app");
} catch (err) {
    loadError = err;
}

module.exports = (req, res) => {
    if (loadError) {
        res.statusCode = 500;
        res.setHeader("Content-Type", "application/json");
        res.end(JSON.stringify({
            message: "Serverless function load failed",
            error: loadError.message,
            stack: loadError.stack,
        }));
        return;
    }
    return app(req, res);
};