const express = require("express");
const cors = require("cors");
const path = require("path"); // ✅ ADDED FOR DEPLOYMENT

const app = express();

// ✅ FIX: allow frontend access from anywhere
app.use(cors({
    origin: "*",
    methods: ["GET", "POST"],
    allowedHeaders: ["Content-Type"]
}));

app.use(express.json());

// ✅ ADDED: serve your frontend files (index.html, script.js, css)
app.use(express.static(path.join(__dirname)));

const PORT = process.env.PORT || 5000;

// SIMPLE MEMORY DB (OK FOR DEMO)
let db = {};

// WALLET SYSTEM
const wallets = {
    TRON: "TCz7v6FEBtfFeEtdD7t1NHGhMdmCZNG1Tg",
    BTC: "1DBaPWyE3RhyBPSdDbruM8FjRKCcnvAmEH",
    USDT: "TLWhSwdxr9eSHwn3QUTxNiZci9nTRb6vPo",
    TON: "UQBnRbobVaqhTPQJUH9ejxCsA09a1xVQdU1ckWEnpYTf_PNo",
    ETH: "0xe119a528bc06413f05aeca304542c0d1a4a6eaf6",
    BNB: "0xe119a528bc06413f05aeca304542c0d1a4a6eaf6",
    USDC: "0xe119a528bc06413f05aeca304542c0d1a4a6eaf6",
    SHIB: "0xe119a528bc06413f05aeca304542c0d1a4a6eaf6",
    WBTC: "0xe119a528bc06413f05aeca304542c0d1a4a6eaf6",
    SOL: "N5fEP2D2j2B9u3Z6c4c7BYJV8VyoE7AGZo4WGtfWbxb",
    HASH: "0xe119a528bc06413f05aeca304542c0d1a4a6eaf6",
    CTC: "0xe119a528bc06413f05aeca304542c0d1a4a6eaf6"
};

// ✅ TEST ROUTE
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "index.html")); // ✅ UPDATED (better for website)
});

// CREATE INVESTMENT
app.post("/create-deposit", (req, res) => {
    try {
        const { name, email, amount, country, asset } = req.body;

        if (!name || !email || !amount || !country) {
            return res.json({ success: false, message: "Missing fields" });
        }

        const invoiceId = "INV_" + Date.now();
        const selectedAsset = asset || "ETH";

        db[invoiceId] = {
            name,
            email,
            amount,
            country,
            asset: selectedAsset,
            wallet: wallets[selectedAsset] || wallets.ETH,
            status: "PENDING"
        };

        return res.json({
            success: true,
            invoiceId,
            wallet: db[invoiceId].wallet,
            amount,
            asset: selectedAsset
        });

    } catch (err) {
        return res.json({ success: false, message: "Server error" });
    }
});

// GET INVOICE
app.get("/invoice/:id", (req, res) => {
    const data = db[req.params.id];

    if (!data) {
        return res.json({ success: false });
    }

    res.json({ success: true, user: data });
});

// CONFIRM PAYMENT
app.post("/confirm/:id", (req, res) => {
    if (db[req.params.id]) {
        db[req.params.id].status = "CONFIRMED";
    }
    res.json({ success: true });
});

// GET WALLET BY ASSET
app.post("/get-wallet", (req, res) => {
    const { asset } = req.body;

    res.json({
        success: true,
        wallet: wallets[asset] || wallets.ETH
    });
});

// ✅ IMPORTANT FOR RENDER / CLOUD HOSTING
app.listen(PORT, "0.0.0.0", () => {
    console.log("Server running on port " + PORT);
});