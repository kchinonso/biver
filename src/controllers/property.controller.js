const Property = require("../models/Property");

// ======================
// Create Property (Admin/Agent)
// ======================
exports.createProperty = async (req, res) => {
  try {
    const propertyData = req.body;
    propertyData.agent = req.user.id; // attach logged-in user as agent

    const property = await Property.create(propertyData);

    res.status(201).json({
      success: true,
      property,
    });
  } catch (error) {
    console.error("Create Property error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// ======================
// Get All Properties
// ======================
exports.getProperties = async (req, res) => {
  try {
    const properties = await Property.find().populate("agent", "name email");

    res.json({ success: true, properties });
  } catch (error) {
    console.error("Get Properties error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// ======================
// Get Single Property
// ======================
exports.getProperty = async (req, res) => {
  try {
    const property = await Property.findById(req.params.id).populate(
      "agent",
      "name email"
    );

    if (!property) {
      return res.status(404).json({ success: false, message: "Property not found" });
    }

    res.json({ success: true, property });
  } catch (error) {
    console.error("Get Property error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// ======================
// Update Property (Admin/Agent)
// ======================
exports.updateProperty = async (req, res) => {
  try {
    let property = await Property.findById(req.params.id);

    if (!property) {
      return res.status(404).json({ success: false, message: "Property not found" });
    }

    // Allow only agent/admin who created it
    if (property.agent.toString() !== req.user.id && req.user.role !== "admin") {
      return res.status(403).json({ success: false, message: "Not authorized" });
    }

    property = await Property.findByIdAndUpdate(req.params.id, req.body, { new: true });

    res.json({ success: true, property });
  } catch (error) {
    console.error("Update Property error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// ======================
// Delete Property (Admin/Agent)
// ======================
exports.deleteProperty = async (req, res) => {
  try {
    // Use findById first to check existence
    const property = await Property.findById(req.params.id);

    if (!property) {
      return res.status(404).json({ success: false, message: "Property not found" });
    }

    // Allow only agent/admin who created it
    if (property.agent.toString() !== req.user.id && req.user.role !== "admin") {
      return res.status(403).json({ success: false, message: "Not authorized" });
    }

    // Delete the document safely
    await Property.findByIdAndDelete(req.params.id);

    res.json({ success: true, message: "Property deleted" });
  } catch (error) {
    console.error("Delete Property error:", error);

    // Handle invalid ObjectId errors
    if (error.kind === "ObjectId") {
      return res.status(400).json({ success: false, message: "Invalid property ID" });
    }

    res.status(500).json({ success: false, message: "Server error" });
  }
};