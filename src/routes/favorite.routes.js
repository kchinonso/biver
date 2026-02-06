const express = require("express");
const router = express.Router();

const { addFavorite, getFavorites, removeFavorite } = require("../controllers/favorite.controller");
const { protect } = require("../middlewares/auth.middleware");

// All routes require authentication
router.use(protect);

router.post("/:propertyId", addFavorite);        // Add to favorites
router.get("/", getFavorites);                   // List user's favorites
router.delete("/:propertyId", removeFavorite);   // Remove from favorites

module.exports = router;
