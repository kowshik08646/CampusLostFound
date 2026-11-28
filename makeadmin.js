
const dotenv = require("dotenv");
const mongoose = require("mongoose");
const User = require("./models/User");

dotenv.config();

async function makeAdmin() {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        const user = await User.findOneAndUpdate(
            { email: "demo@campus.com" },
            { role: "admin" },
            { new: true }
        );

        if (!user) {
            console.log("Demo user not found!");
        } else {
            console.log("Admin role assigned successfully!");
            console.log("Email:", user.email);
            console.log("Role:", user.role);
        }
    } catch (error) {
        console.log("Error:", error.message);
    } finally {
        await mongoose.disconnect();
    }
}

makeAdmin();
