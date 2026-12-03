const dotenv = require("dotenv");
dotenv.config();

const mongoose = require("mongoose");
const bcrypt = require("bcrypt");

const connectDB = require("../config/db");
const User = require("../models/user");

const managerseed = async () => {
    try {
        
        await connectDB();

    
        const existingManager = await User.findOne({
            role: "manager"
        });

        if (existingManager) {
            console.log("Manager already exists");
            return;
        }

        const name = process.env.MANAGER_NAME;
        const email = process.env.MANAGER_EMAIL;
        const password = process.env.MANAGER_PASSWORD;
        const age = Number(process.env.MANAGER_AGE);

        if (!name || !email || !password || !process.env.MANAGER_AGE) {
            throw new Error("Manager details are missing in .env");
        }

        
        const hashedPassword = await bcrypt.hash(password, 10);

       
        await User.create({
            name,
            email,
            password: hashedPassword,
            age,
            role: "manager"
        });

        console.log("Manager created successfully");

    } catch (error) {
        console.log("Manager seeding failed:", error.message);
        process.exitCode = 1;

    } finally {
        
        await mongoose.disconnect();
    }
};

managerseed();