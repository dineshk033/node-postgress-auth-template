const express = require("express");
const router = express.Router();
const dotenv = require("dotenv");
dotenv.config();
const authController = require("../controllers/authController");

// Register
router.post("/register", authController.register);
// Login
router.post("/login", authController.login);

// Protected route example: get current user
const authMiddleware = require("../middleware/auth");
router.get("/me", authMiddleware, authController.getMe);

module.exports = router;
