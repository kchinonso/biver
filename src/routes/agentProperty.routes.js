const express = require("express");
const { protect } = require("../middlewares/auth.middleware");
const { agentOnly } = require("../middlewares/agent.middleware");

const {
  createProperty,
  getMyProperties,
  getMyProperty,
  updateMyProperty,
  deleteMyProperty,
} = require("../controllers/agentProperty.controller");

const router = express.Router();

router.use(protect, agentOnly);

router.post("/properties", createProperty);
router.get("/properties", getMyProperties);
router.get("/properties/:id", getMyProperty);
router.put("/properties/:id", updateMyProperty);
router.delete("/properties/:id", deleteMyProperty);

module.exports = router;
