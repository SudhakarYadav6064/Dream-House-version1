require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const path = require("path");
const fs = require("fs");
const cors = require("cors");
const SellerRoute = require("./controller/SellerRouter");
const BuyerRoute = require("./controller/BuyerRouter");
const Mail = require("./controller/Mail");

function createApp() {
    const app = express();
    app.use(cors());
    app.use(express.json());
    app.use(express.urlencoded({ extended: true }));
    app.use("/uploads", express.static(path.join(__dirname, "uploads")));

    app.get("/api/health", (req, res) => res.json({ status: "ok", review: 1, brand: "Dream House" }));
    app.use("/SellerRoute", SellerRoute);
    app.use("/BuyerRoute", BuyerRoute);
    app.use("/Mail", Mail);

    const build = path.join(__dirname, "frontend", "build");
    const indexFile = path.join(build, "index.html");
    if (fs.existsSync(indexFile)) {
        app.use(express.static(build));
        app.get("*", (req, res) => res.sendFile(indexFile));
    }

    return app;
}

async function start() {
    if (!process.env.MONGO_URI) {
        console.error("MONGO_URI is not set. Run npm run local to open the review site with demo listings.");
        process.exit(1);
    }
    mongoose.set("strictQuery", true);
    await mongoose.connect(process.env.MONGO_URI);
    console.log("connected to DB");
    const port = process.env.PORT || 4000;
    const server = await new Promise((resolve) => {
        const listening = createApp().listen(port, () => {
            console.log(`Dream House review 1 is on port ${port}`);
            resolve(listening);
        });
    });
    return server;
}

module.exports = { createApp, start };

if (require.main === module) {
    start().catch((err) => {
        console.error("Failed to start:", err.message);
        process.exit(1);
    });
}
