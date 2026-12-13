const express = require("express");
const cors = require("cors");
const app = express();
const usersRouter = require("./src/routes/user.route");
const authRouter = require("./src/routes/auth.route");
const bookRouter = require("./src/routes/book.route");
const ledgerRouter = require("./src/routes/ledger.route");
const cartRouter = require("./src/routes/cart.route");
const requestRouter = require("./src/routes/request.route");
const config = require("./src/config/index");
const MongoDB = require("./src/utils/mongodb.util");

app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

app.use(async (req, res, next) => {
    try {
        if (!MongoDB.client) {
            await MongoDB.connect(config.db.uri);
        }
        next();
    } catch (error) {
        console.error("Không thể kết nối đến MongoDB:", error);
         res.status(500).json({
            message: "Không thể kết nối cơ sở dữ liệu.",
            error: error.message,
            hasMongoUri: Boolean(process.env.MONGODB_URI),
        });
    }
});

app.use("/api/users", usersRouter);
app.use("/api/books", bookRouter);
app.use("/api/auth", authRouter);
app.use("/api/ledgers", ledgerRouter);
app.use("/api/cart", cartRouter);
app.use("/api/requests", requestRouter);

app.get("/api/health", async (req, res) => {
    try {
        const count = await MongoDB.client.db().collection("SACH").countDocuments();
        res.json({ ok: true, hasMongoUri: Boolean(process.env.MONGODB_URI), booksCount: count });
    } catch (error) {
        res.status(500).json({ ok: false, error: error.message });
    }
});

module.exports = app;
