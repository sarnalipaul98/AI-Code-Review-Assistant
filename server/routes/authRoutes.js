
const express = require("express");
const router = express.Router();

const {
    registerUser,
    loginUser,
    updateProfile,
    changePassword
} = require("../controllers/authController");
const protect = require("../middleware/authMiddleware");

// Registration API
router.post("/register", registerUser);

// Login API
router.post("/login", loginUser);

// Protected Profile API
router.get("/profile", protect, (req, res) => {
    res.status(200).json({
        message: "You accessed a protected route successfully!",
        user: req.user
    });
});
// Update Profile API
router.put("/profile", protect, updateProfile);

// Change Password API
router.put("/change-password", protect, changePassword);
module.exports = router;
