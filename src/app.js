const express = require("express");
const cors = require("cors");

// ======================
// Import routes
// ======================
const authRoutes = require("./routes/auth.routes");
const userRoutes = require("./routes/user.routes");
const propertyRoutes = require("./routes/property.routes");   // Public properties
const favoriteRoutes = require("./routes/favorite.routes");   // Favorites
const cartRoutes = require("./routes/cart.routes");           // Cart
const agentPropertyRoutes = require("./routes/agentProperty.routes"); // 👈 Agent CRUD
const adminPropertyRoutes = require("./routes/admin.property.routes");
const adminUserRoutes = require("./routes/admin.user.routes");

const app = express();

// ======================
// Middleware
// ======================
app.use(cors());                                 // Enable CORS
app.use(express.json());                         // Parse JSON bodies
app.use(express.urlencoded({ extended: true })); // Parse URL-encoded bodies

// ======================
// Routes
// ======================
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/properties", propertyRoutes);       // Public (users/admin)
app.use("/api/favorites", favoriteRoutes);
app.use("/api/cart", cartRoutes);

// 🔐 Agent-only routes
app.use("/api/agent", agentPropertyRoutes);
app.use("/api/admin", adminPropertyRoutes);
app.use("/api/admin", adminUserRoutes);

// ======================
// Health check
// ======================
app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

// ======================
// 404 handler
// ======================
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "API endpoint not found",
  });
});

// ======================
// Global error handler
// ======================
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: "Server error",
  });
});

module.exports = app;
