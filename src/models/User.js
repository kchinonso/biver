const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },
    phone: { type: String },
    password: {
      type: String,
      required: true,
      select: false, // VERY IMPORTANT
    },
    role: {
      type: String,
      enum: ["user", "admin", "agent"],
      default: "user",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);
