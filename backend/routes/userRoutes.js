const express = require("express")
const router = express.Router();

const {registerUser, loginUser} = require("../controller/usercontroller")

router.post("/register",registerUser);
router.post("/login",loginUser);
router.get("/getUsers",
    authmiddleware,
    authorizedrole("admin"),
    getUsers
)

module.exports = router;