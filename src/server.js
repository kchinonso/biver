require("dotenv").config();
const app = require("./app");
const connectDB = require("./config/db");

// Connect to MongoDB
connectDB();

const PORT = process.env.PORT || 5000;

// ======================
// Register routes
// ======================

// Import routes
const authRoutes = require("./routes/auth.routes");
const userRoutes = require("./routes/user.routes");

// Mount routes
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);

// ======================
// Start server
// ======================
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
