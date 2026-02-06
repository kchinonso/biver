exports.agentOnly = (req, res, next) => {
  if (req.user.role !== "agent") {
    return res.status(403).json({
      success: false,
      message: "Agent access only",
    });
  }
  next();
};
