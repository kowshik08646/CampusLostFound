
const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/auth");
const { admin } = require("../middleware/admin");

const Item = require("../models/Item");
const Claim = require("../models/Claim");
const User = require("../models/User");

// Admin dashboard statistics
router.get("/stats", protect, admin, async (req, res) => {
    try {
        const totalUsers = await User.countDocuments();
        const totalItems = await Item.countDocuments();
        const lostItems = await Item.countDocuments({ type: "lost" });
        const foundItems = await Item.countDocuments({ type: "found" });
        const totalClaims = await Claim.countDocuments();
        const pendingClaims = await Claim.countDocuments({ status: "pending" });

        res.json({
            totalUsers,
            totalItems,
            lostItems,
            foundItems,
            totalClaims,
            pendingClaims
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// View all users
router.get("/users", protect, admin, async (req, res) => {
    try {
        const users = await User.find().select("-password");
        res.json(users);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// View all items
router.get("/items", protect, admin, async (req, res) => {
    try {
        const items = await Item.find()
            .populate("reportedBy", "name email")
            .sort({ createdAt: -1 });

        res.json(items);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// View all claims
router.get("/claims", protect, admin, async (req, res) => {
    try {
        const claims = await Claim.find()
            .populate("item", "name type")
            .populate("claimedBy", "name email")
            .sort({ createdAt: -1 });

        res.json(claims);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
