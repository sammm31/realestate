
const User = require("../models/user");
const bcrypt = require("bcrypt");

const registerUser = async (req, res) => {
    try {
        const { name, email, password, age } = req.body;

        if (!name || !email || !password || !age) {
            return res.status(400).json({
                success: false,
                message: "all fields are required"
            });
        }

        const existinguser = await User.findOne({ email });

        console.log(existinguser);

        if (existinguser) {
            return res.status(409).json({
                success: false,
                message: "user already exists",
                data: email
            });
        }

        const hashedpassword = await bcrypt.hash(password, 10);

        const data = new User({
            name,
            email,
            password: hashedpassword,
            age
        });

        await data.save();

        res.status(200).json({
            success: true,
            message: "Data stored successfully",
            data: {
                id: data._id,
                name: data.name,
                email: data.email,
                age: data.age
            }
        });

    } catch (error) {
        if (error.name === "ValidationError") {
            return res.status(400).json({
                success: false,
                message: error.message
            });
        }

        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "email already exists"
            });
        }

        res.status(500).json({
            success: false,
            message: "Registration failed"
        });
    }
};


const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(400).json({
                success: false,
                message: "no user id is found"
            });
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(400).json({
                success: false,
                message: "password is wrong"
            });
        }

        res.status(200).json({
            success: true,
            message: "login success",
           
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Login failed"
        });
    }
};


module.exports = { registerUser, loginUser };
