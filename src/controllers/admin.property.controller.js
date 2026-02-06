const Property = require("../models/property");

// GET /api/admin/properties
exports.getAllPropertiesAdmin = async (req, res) => {
  const properties = await Property.find()
    .populate("agent", "name email phone")
    .sort({ createdAt: -1 });

  res.json({ success: true, data: properties });
};

// GET /api/admin/properties/pending
exports.getPendingProperties = async (req, res) => {
  const properties = await Property.find({
    approvalStatus: "pending",
  }).populate("agent", "name email phone");

  res.json({ success: true, data: properties });
};

// PUT /api/admin/properties/:id/approve
exports.approveProperty = async (req, res) => {
  const property = await Property.findById(req.params.id);

  if (!property) {
    return res.status(404).json({ success: false, message: "Property not found" });
  }

  property.approvalStatus = "approved";
  property.approvedAt = new Date();
  property.approvedBy = req.user.id;

  await property.save();

  res.json({
    success: true,
    message: "Property approved successfully",
  });
};

// PUT /api/admin/properties/:id/reject
exports.rejectProperty = async (req, res) => {
  const property = await Property.findById(req.params.id);

  if (!property) {
    return res.status(404).json({ success: false, message: "Property not found" });
  }

  property.approvalStatus = "rejected";
  await property.save();

  res.json({
    success: true,
    message: "Property rejected",
  });
};
