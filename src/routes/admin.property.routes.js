const express = require("express");
const { protect, authorize } = require("../middlewares/auth.middleware");
const {
  getAllPropertiesAdmin,     // ✅ Correct name from controller
  getPendingProperties,
  approveProperty,
  rejectProperty,
} = require("../controllers/admin.property.controller");

const router = express.Router();

// 🔐 Protect ALL admin routes
router.use(protect);
router.use(authorize("admin"));

// 📌 Admin property management
router.get("/properties", getAllPropertiesAdmin);  // ✅ Use correct function name
router.get("/properties/pending", getPendingProperties);
router.put("/properties/:id/approve", approveProperty);
router.put("/properties/:id/reject", rejectProperty);

module.exports = router;