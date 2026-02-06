const Cart = require("../models/Cart");

// ======================
// Add to Cart
// ======================
exports.addToCart = async (req, res) => {
  try {
    const cartItem = await Cart.create({
      user: req.user.id,
      property: req.params.propertyId,
    });

    res.status(201).json({
      success: true,
      cart: cartItem,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: "Property already in cart",
      });
    }

    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

// ======================
// Remove from Cart
// ======================
exports.removeFromCart = async (req, res) => {
  const cartItem = await Cart.findOne({
    user: req.user.id,
    property: req.params.propertyId,
  });

  if (!cartItem) {
    return res.status(404).json({
      success: false,
      message: "Item not found in cart",
    });
  }

  await cartItem.deleteOne();

  res.json({
    success: true,
    message: "Removed from cart",
  });
};

// ======================
// Get My Cart
// ======================
exports.getMyCart = async (req, res) => {
  const cart = await Cart.find({ user: req.user.id })
    .populate("property");

  res.json({
    success: true,
    count: cart.length,
    cart,
  });
};
