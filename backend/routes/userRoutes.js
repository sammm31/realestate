
const express = require("express");
const router = express.Router();

const authmiddleware = require("../middleware/authmiddleware");
const authorizedrole = require("../middleware/rolemiddleware");
const limiter = require("../middleware/ratelimit");
const upload = require("../middleware/uploadmiddleware");

const {
    registerUser,
    loginUser,
    getUsers,
    createAgent,
    updateuserprofile,
    uploadProfilePhoto,
    getProfilePhoto
} = require("../controller/usercontroller");

router.post("/register", limiter, registerUser);


router.post("/login", limiter, loginUser);


router.get(
    "/getUsers",
    authmiddleware,
    authorizedrole("manager"),
    getUsers
);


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


router.post(
    "/upload-profile-photo",
    authmiddleware,
    upload.single("profilePhoto"),
    uploadProfilePhoto
);


router.get(
    "/get-profile-photo",
    authmiddleware,
    getProfilePhoto
);

module.exports = router;
