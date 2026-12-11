const express = require("express");
const tokenChecker = require("../middleware/tokenChecker");
const UsersController = require("../controllers/users");
const ProfileController = require("../controllers/profile")

const router = express.Router();

router.post("/", UsersController.create);

router.patch("/me/avatar", tokenChecker, UsersController.updateAvatar);

// FOR PROFILE PAGE
router.get("/:userId", tokenChecker, ProfileController.getProfile);

module.exports = router;
