const express = require("express")
const router = express.Router();
const authmiddleware = require("../middleware/authmiddleware");
const authorizedrole = require("../middleware/rolemiddleware");
const limiter = require("../middleware/ratelimit");

const {registerUser, loginUser,getUsers,createAgent,updateuserprofile} = require("../controller/usercontroller")

router.post("/register",limiter,registerUser);
router.post("/login",limiter,loginUser);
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
router.patch(
    "/updateuserprofile",
    authmiddleware,
    updateuserprofile
);
module.exports = router;