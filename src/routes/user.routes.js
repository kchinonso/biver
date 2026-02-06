const express = require("express");
const { protect } = require("../middlewares/auth.middleware");
const { adminOnly } = require("../middlewares/admin.middleware");
const {
  getMe,
  getAllUsers,
  deleteUser,
  updateUserRole,
} = require("../controllers/user.controller");

const router = express.Router();

// Logged-in user
router.get("/me", protect, getMe);

// Admin routes
router.get("/", protect, adminOnly, getAllUsers);
router.delete("/:id", protect, adminOnly, deleteUser);
router.put("/:id/role", protect, adminOnly, updateUserRole);

module.exports = router;
