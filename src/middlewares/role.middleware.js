const authorize = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: "Authentication required",
      });
    }

    const userRole = req.user.role;

    // Check direct role match
    if (allowedRoles.includes(userRole)) {
      return next();
    }

    // HOST users can access GUEST operations (both panels)
    if (userRole === "HOST" && allowedRoles.includes("GUEST")) {
      return next();
    }

    return res.status(403).json({
      success: false,
      message: "You do not have permission to perform this action",
    });
  };
};

module.exports = authorize;