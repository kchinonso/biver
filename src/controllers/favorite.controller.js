const Favorite = require("../models/Favorite");
const Property = require("../models/Property");

// Add property to favorites
exports.addFavorite = async (req, res) => {
  try {
    const userId = req.user._id;
    const propertyId = req.params.propertyId;

    // Check if property exists
    const property = await Property.findById(propertyId);
    if (!property) {
      return res.status(404).json({ success: false, message: "Property not found" });
    }

    // Create favorite
    const favorite = await Favorite.create({ user: userId, property: propertyId });
    res.status(201).json({ success: true, favorite });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ success: false, message: "Property already in favorites" });
    }
    console.error("Add favorite error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// List user favorites
exports.getFavorites = async (req, res) => {
  try {
    const userId = req.user._id;
    const favorites = await Favorite.find({ user: userId }).populate("property");
    res.json({ success: true, favorites });
  } catch (error) {
    console.error("Get favorites error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// Remove favorite
exports.removeFavorite = async (req, res) => {
  try {
    const userId = req.user._id;
    const propertyId = req.params.propertyId;

    const favorite = await Favorite.findOneAndDelete({ user: userId, property: propertyId });
    if (!favorite) {
      return res.status(404).json({ success: false, message: "Favorite not found" });
    }

    res.json({ success: true, message: "Favorite removed" });
  } catch (error) {
    console.error("Remove favorite error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};
