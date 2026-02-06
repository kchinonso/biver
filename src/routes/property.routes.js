const express = require("express");
const {
  createProperty,
  getProperties,
  getProperty,
  updateProperty,
  deleteProperty,
} = require("../controllers/property.controller");

const { protect } = require("../middlewares/auth.middleware");

const router = express.Router();

// Public route
router.get("/", getProperties);
router.get("/:id", getProperty);

// Protected routes (agent/admin only)
router.post("/", protect, createProperty);
router.put("/:id", protect, updateProperty);
router.delete("/:id", protect, deleteProperty);

module.exports = router;
