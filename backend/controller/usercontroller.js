
const User = require("../models/user");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");


const registerUser = async (req, res) => {
    try {
        const { name, email, password, age } = req.body;

        if (!name || !email || !password || !age) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }

        const existinguser = await User.findOne({ email });

        if (existinguser) {
            return res.status(400).json({
                success: false,
                message: "User already exists"
            });
        }

        const hashedpassword = await bcrypt.hash(password, 10);

        const user = new User({
            name,
            email,
            password: hashedpassword,
            age
        });

        const data = await user.save();

        const tokenvar = jwt.sign(
            { id: data._id, role: "user" },
            process.env.JWT_SECRET,
            { expiresIn: process.env.JWT_EXPIRES }
        );

        return res.status(201).json({
            success: true,
            message: "User registered successfully",
            token: tokenvar,
            data: {
                id: data._id,
                name: data.name,
                email: data.email,
                age: data.age
            }
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Email and password are required"
            });
        }

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "No user found"
            });
        }

        const ismatch = await bcrypt.compare(password, user.password);

        if (!ismatch) {
            return res.status(400).json({
                success: false,
                message: "Invalid password"
            });
        }

        const tokenvar = jwt.sign(
            { id: user._id, role: "user" },
            process.env.JWT_SECRET,
            { expiresIn: process.env.JWT_EXPIRES }
        );

        return res.status(200).json({
            success: true,
            message: "Login successful",
            token: tokenvar,
            data: {
                id: user._id,
                name: user.name,
                email: user.email,
                age: user.age
            }
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};



const getUsers = async (req, res) => {
    try {
        const users = await User.find().select("-password");

        return res.status(200).json({
            success: true,
            message: "Data fetched successfully",
            data: users
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};



module.exports = {registerUser,loginUser,getUsers};
