
const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");
const dotenv = require("dotenv");

dotenv.config();
connectDB();

const userRoutes = require("./routes/userRoutes");
const errorhandlingmiddleware = require("./middleware/errorhandlingmiddleware");

const app = express();

const allowedorigins = [
    "http://localhost:5173",
    "https://realestate-ten-tawny.vercel.app/"
    
];

const corsOptions = {
    origin: function (origin, callback) {
        if (!origin || allowedorigins.includes(origin)) {
            callback(null, true);
        } else {
            callback(new Error("Not allowed by CORS"));
        }
    },
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"]
};

app.use(cors(corsOptions));
app.use(express.json());

app.use("/api/users", userRoutes);

app.get("/api/get", (req, res) => {
    res.status(200).json({
        success: true,
        message: "ok success"
    });
});

app.use(errorhandlingmiddleware);

app.listen(5001, () => {
    console.log("Server is running on port 5001");
    console.log("Success");
});
