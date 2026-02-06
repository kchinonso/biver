const express = require("express");
const { protect } = require("../middlewares/auth.middleware");
const {
  addToCart,
  removeFromCart,
  getMyCart,
} = require("../controllers/cart.controller");

const router = express.Router();

router.use(protect);

router.get("/", getMyCart);
router.post("/:propertyId", addToCart);
router.delete("/:propertyId", removeFromCart);

module.exports = router;
