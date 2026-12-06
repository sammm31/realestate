const express = require("express")
const router = express.Router();
const authmiddleware = require("../middleware/authmiddleware");
const authorizedrole = require("../middleware/rolemiddleware");


const {registerUser, loginUser,getUsers,createAgent} = require("../controller/usercontroller")

router.post("/register",registerUser);
router.post("/login",loginUser);
router.get("/getUsers",
    authmiddleware,
    authorizedrole("manager"),
    getUsers
)
router.post(
    "/createAgent",
    authmiddleware,
    authorizedrole("manager"),
    createAgent
);
module.exports = router;