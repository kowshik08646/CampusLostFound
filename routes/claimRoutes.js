
const express = require("express");
const Claim = require("../models/Claim");
const Item = require("../models/Item");
const { protect } = require("../middleware/auth");

const router = express.Router();

// SUBMIT A CLAIM
router.post("/", protect, async (req, res) => {
    try {
        const { itemId, message } = req.body;

        if (!itemId || !message) {
            return res.status(400).json({
                message: "Item ID and message are required"
            });
        }

        const item = await Item.findById(itemId);

        if (!item) {
            return res.status(404).json({
                message: "Item not found"
            });
        }

        if (item.reportedBy.toString() === req.user.id) {
            return res.status(400).json({
                message: "You cannot claim your own item"
            });
        }

        if (item.status !== "active") {
            return res.status(400).json({
                message: "This item is no longer available"
            });
        }

        const existingClaim = await Claim.findOne({
            item: itemId,
            claimedBy: req.user.id,
            status: { $ne: "rejected" }
        });

        if (existingClaim) {
            return res.status(409).json({
                message: "You have already submitted a claim"
            });
        }

        const claim = await Claim.create({
            item: itemId,
            claimedBy: req.user.id,
            message
        });

        res.status(201).json({
            message: "Claim submitted successfully",
            claim
        });

    } catch (error) {
        res.status(400).json({
            message: "Claim submission failed",
            error: error.message
        });
    }
});

// VIEW MY CLAIMS
router.get("/my", protect, async (req, res) => {
    try {
        const claims = await Claim.find({
            claimedBy: req.user.id
        })
        .populate("item")
        .sort({ createdAt: -1 });

        res.json(claims);

    } catch (error) {
        res.status(500).json({
            message: "Failed to retrieve claims"
        });
    }
});

// VIEW CLAIMS FOR MY LISTINGS
router.get("/received", protect, async (req, res) => {
    try {
        const myItems = await Item.find({
            reportedBy: req.user.id
        }).select("_id");

        const itemIds = myItems.map(item => item._id);

        const claims = await Claim.find({
            item: { $in: itemIds }
        })
        .populate("item")
        .populate("claimedBy", "name email")
        .sort({ createdAt: -1 });

        res.json(claims);

    } catch (error) {
        res.status(500).json({
            message: "Failed to retrieve received claims"
        });
    }
});

// APPROVE OR REJECT CLAIM
router.put("/:id", protect, async (req, res) => {
    try {
        const { status } = req.body;

        if (!["approved", "rejected"].includes(status)) {
            return res.status(400).json({
                message: "Status must be approved or rejected"
            });
        }

        const claim = await Claim.findById(req.params.id)
            .populate("item");

        if (!claim) {
            return res.status(404).json({
                message: "Claim not found"
            });
        }

        if (claim.item.reportedBy.toString() !== req.user.id) {
            return res.status(403).json({
                message: "Only the item owner can review this claim"
            });
        }

        if (claim.status !== "pending") {
            return res.status(400).json({
                message: "This claim has already been reviewed"
            });
        }

        claim.status = status;
        await claim.save();

        if (status === "approved") {
            await Claim.updateMany(
                {
                    item: claim.item._id,
                    _id: { $ne: claim._id },
                    status: "pending"
                },
                {
                    $set: { status: "rejected" }
                }
            );

            await Item.findByIdAndUpdate(claim.item._id, {
                status: "claimed"
            });
        }

        res.json({
            message: `Claim ${status} successfully`,
            claim
        });

    } catch (error) {
        res.status(400).json({
            message: "Failed to update claim",
            error: error.message
        });
    }
});

module.exports = router;
