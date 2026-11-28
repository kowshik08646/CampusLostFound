
const express = require("express");
const Item = require("../models/Item");
const { protect } = require("../middleware/auth");

const router = express.Router();

// CREATE LOST OR FOUND ITEM
router.post("/", protect, async (req, res) => {
    try {
        const {
            name,
            category,
            description,
            location,
            date,
            type,
            image
        } = req.body;

        if (
            !name ||
            !category ||
            !description ||
            !location ||
            !date ||
            !type
        ) {
            return res.status(400).json({
                message: "Please fill all required fields"
            });
        }

        if (!["lost", "found"].includes(type)) {
            return res.status(400).json({
                message: "Type must be lost or found"
            });
        }

        const item = await Item.create({
            name,
            category,
            description,
            location,
            date,
            type,
            image: image || "",
            reportedBy: req.user.id
        });

        res.status(201).json({
            message: "Item reported successfully",
            item
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to report item",
            error: error.message
        });
    }
});

// GET ALL ITEMS WITH SEARCH AND FILTERS
router.get("/", async (req, res) => {
    try {
        const { search, category, location, type } = req.query;

        let filter = {};

        if (search) {
            filter.$or = [
                {
                    name: {
                        $regex: search,
                        $options: "i"
                    }
                },
                {
                    description: {
                        $regex: search,
                        $options: "i"
                    }
                }
            ];
        }

        if (category) {
            filter.category = category;
        }

        if (location) {
            filter.location = {
                $regex: location,
                $options: "i"
            };
        }

        if (type) {
            filter.type = type;
        }

        const items = await Item.find(filter)
            .populate("reportedBy", "name email")
            .sort({ createdAt: -1 });

        res.json({
            count: items.length,
            items
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to retrieve items",
            error: error.message
        });
    }
});

// GET SINGLE ITEM
router.get("/:id", async (req, res) => {
    try {
        const item = await Item.findById(req.params.id)
            .populate("reportedBy", "name email");

        if (!item) {
            return res.status(404).json({
                message: "Item not found"
            });
        }

        res.json(item);

    } catch (error) {
        res.status(400).json({
            message: "Invalid item ID"
        });
    }
});

// UPDATE OWN ITEM
router.put("/:id", protect, async (req, res) => {
    try {
        const item = await Item.findById(req.params.id);

        if (!item) {
            return res.status(404).json({
                message: "Item not found"
            });
        }

        if (item.reportedBy.toString() !== req.user.id) {
            return res.status(403).json({
                message: "You cannot update this item"
            });
        }

        const allowedFields = [
            "name",
            "category",
            "description",
            "location",
            "date",
            "type",
            "image"
        ];

        allowedFields.forEach(field => {
            if (req.body[field] !== undefined) {
                item[field] = req.body[field];
            }
        });

        await item.save();

        res.json({
            message: "Item updated successfully",
            item
        });

    } catch (error) {
        res.status(400).json({
            message: "Failed to update item",
            error: error.message
        });
    }
});

// DELETE OWN ITEM
router.delete("/:id", protect, async (req, res) => {
    try {
        const item = await Item.findById(req.params.id);

        if (!item) {
            return res.status(404).json({
                message: "Item not found"
            });
        }

        if (item.reportedBy.toString() !== req.user.id) {
            return res.status(403).json({
                message: "You cannot delete this item"
            });
        }

        await Item.findByIdAndDelete(req.params.id);

        res.json({
            message: "Item deleted successfully"
        });

    } catch (error) {
        res.status(400).json({
            message: "Failed to delete item",
            error: error.message
        });
    }
});

module.exports = router;
