const express = require("express");
const { protect, authorize } = require("../middlewares/auth.middleware");
const {
  getAllUsers,
  updateUserRole,
} = require("../controllers/admin.user.controller");

const router = express.Router();

// 🔐 Admin only
router.use(protect);
router.use(authorize("admin"));

router.get("/users", getAllUsers);
router.put("/users/:id/role", updateUserRole);

module.exports = router;
