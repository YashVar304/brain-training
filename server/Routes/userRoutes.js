const express = require("express");
const router = express.Router();
const userController = require("../Controllers/userController");


// POST endpoint to create a new user
router.post("/users", userController.createUser);

router.get("/:id", userController.getUserById);

module.exports = router;