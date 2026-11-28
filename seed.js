
const dotenv = require("dotenv");
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const User = require("./models/User");
const Item = require("./models/Item");

dotenv.config();

const sampleItems = [
    {
        name: "Samsung Galaxy Phone",
        category: "Electronics",
        description: "Black Samsung phone with a protective cover.",
        location: "Main Library",
        type: "lost"
    },
    {
        name: "Blue Water Bottle",
        category: "Other",
        description: "Blue stainless steel water bottle.",
        location: "Cafeteria",
        type: "found"
    },
    {
        name: "Engineering Mathematics Book",
        category: "Books",
        description: "Mathematics textbook with handwritten notes.",
        location: "Classroom Block A",
        type: "lost"
    },
    {
        name: "Black College Backpack",
        category: "Accessories",
        description: "Black backpack found near the entrance.",
        location: "Main Gate",
        type: "found"
    },
    {
        name: "Student ID Card",
        category: "Documents",
        description: "Student identification card.",
        location: "Computer Lab",
        type: "found"
    },
    {
        name: "Wireless Earbuds",
        category: "Electronics",
        description: "White wireless earbuds in a charging case.",
        location: "Auditorium",
        type: "lost"
    },
    {
        name: "Blue Notebook",
        category: "Books",
        description: "Blue notebook containing lecture notes.",
        location: "Library",
        type: "found"
    },
    {
        name: "Black Wrist Watch",
        category: "Accessories",
        description: "Black wrist watch with a leather strap.",
        location: "Sports Ground",
        type: "lost"
    },
    {
        name: "College ID Holder",
        category: "Accessories",
        description: "Transparent ID card holder with a red strap.",
        location: "Cafeteria",
        type: "found"
    },
    {
        name: "Scientific Calculator",
        category: "Electronics",
        description: "Casio scientific calculator.",
        location: "Classroom Block B",
        type: "lost"
    },
    {
        name: "Blue College Jacket",
        category: "Clothing",
        description: "Blue college jacket with a university logo.",
        location: "Sports Ground",
        type: "lost"
    },
    {
        name: "White Laboratory Coat",
        category: "Clothing",
        description: "White laboratory coat found in the chemistry lab.",
        location: "Chemistry Lab",
        type: "found"
    }
];

async function seedDatabase() {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB Connected Successfully!");

        // Find or create demo user
        let demoUser = await User.findOne({
            email: "demo@campus.com"
        });

        if (!demoUser) {
            const hashedPassword = await bcrypt.hash(
                "Demo123456",
                10
            );

            demoUser = await User.create({
                name: "Demo Student",
                email: "demo@campus.com",
                password: hashedPassword,
                role: "admin"
            });

            console.log("Demo admin account created.");
        }

        // Ensure existing demo user has admin role
        if (demoUser.role !== "admin") {
            demoUser.role = "admin";
            await demoUser.save();
            console.log("Demo account promoted to admin.");
        }

        let added = 0;

        // Add sample items without duplicates
        for (const sample of sampleItems) {
            const existingItem = await Item.findOne({
                name: sample.name,
                reportedBy: demoUser._id
            });

            if (!existingItem) {
                await Item.create({
                    ...sample,
                    date: new Date(),
                    reportedBy: demoUser._id,
                    status: "active"
                });

                added++;
            }
        }

        const totalItems = await Item.countDocuments();

        console.log(`${added} new sample items added.`);
        console.log(`Total items in database: ${totalItems}`);
        console.log("Sample items prepared: 12");
        console.log("Demo email: demo@campus.com");
        console.log("Demo password: Demo123456");

    } catch (error) {
        console.error("Seed Error:", error.message);
    } finally {
        await mongoose.disconnect();
        console.log("Database connection closed.");
    }
}

seedDatabase();
