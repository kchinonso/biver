const Property = require("../models/Property");

/**
 * @desc    Create new property (Agent)
 * @route   POST /api/agent/properties
 */
exports.createProperty = async (req, res) => {
  try {
    const property = await Property.create({
      ...req.body,
      agent: req.user._id,

      // FORCE approval flow
      approvalStatus: "pending",
    });

    res.status(201).json({
      success: true,
      message: "Property submitted for admin approval",
      property,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/**
 * @desc    Get agent properties
 * @route   GET /api/agent/properties
 */
exports.getMyProperties = async (req, res) => {
  try {
    const properties = await Property.find({ agent: req.user._id });

    res.json({
      success: true,
      count: properties.length,
      properties,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/**
 * @desc    Get single agent property
 * @route   GET /api/agent/properties/:id
 */
exports.getMyProperty = async (req, res) => {
  try {
    const property = await Property.findOne({
      _id: req.params.id,
      agent: req.user._id,
    });

    if (!property) {
      return res.status(404).json({
        success: false,
        message: "Property not found",
      });
    }

    res.json({
      success: true,
      property,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/**
 * @desc    Update property (Agent)
 * @route   PUT /api/agent/properties/:id
 */
exports.updateMyProperty = async (req, res) => {
  try {
    // 🚫 Fields agent is NOT allowed to touch
    delete req.body.approvalStatus;
    delete req.body.approvedAt;
    delete req.body.approvedBy;

    const property = await Property.findOne({
      _id: req.params.id,
      agent: req.user._id,
    });

    if (!property) {
      return res.status(404).json({
        success: false,
        message: "Property not found or unauthorized",
      });
    }

    // 🔄 If property was approved, re-send for approval
    if (property.approvalStatus === "approved") {
      property.approvalStatus = "pending";
    }

    Object.assign(property, req.body);
    await property.save();

    res.json({
      success: true,
      message: "Property updated and sent for re-approval",
      property,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/**
 * @desc    Delete property
 * @route   DELETE /api/agent/properties/:id
 */
exports.deleteMyProperty = async (req, res) => {
  try {
    const property = await Property.findOneAndDelete({
      _id: req.params.id,
      agent: req.user._id,
    });

    if (!property) {
      return res.status(404).json({
        success: false,
        message: "Property not found or unauthorized",
      });
    }

    res.json({
      success: true,
      message: "Property deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
