const jwt = require("jsonwebtoken");
const User = require("../models/user");

const authmiddleware = async (req, res, next) => {
    try {

        // Get authorization header
        const authheader = req.headers.authorization;

        // Check whether token exists
        if (!authheader || !authheader.startsWith("Bearer ")) {
            return res.status(401).json({
                success: false,
                message: "Access denied, Token required"
            });
        }

        // Extract token
        const token = authheader.split(" ")[1];

        // Verify token
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        // Find user in database
        const user = await User.findById(decoded.id).select("_id role");

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "User account not found"
            });
        }

        // Store user details in request
        req.user = {
            id: user._id,
            role: user.role
        };

        next();

    } catch (error) {

        if (error.name === "TokenExpiredError" || error.name === "JsonWebTokenError") {
            return res.status(401).json({
                success: false,
                message: "Invalid or Expired Token"
            });
        }

        next(error);
       {/* return res.status(500).json({
            success: false,
            message: "Authentication failed"
        })*/}
    }
};

module.exports = authmiddleware;