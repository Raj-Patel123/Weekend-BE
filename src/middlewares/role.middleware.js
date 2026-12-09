const authorize = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: "Authentication required",
      });
    }

    const userRole = req.user.role;

    if (userRole === "HOST") {
      if (req.user.isHostActive) {
        if (allowedRoles.includes("HOST") || allowedRoles.includes("GUEST")) {
          return next();
        }
      } else {
        // Inactive HOST still retains GUEST access, but cannot access HOST-only routes
        if (allowedRoles.includes("GUEST")) {
          return next();
        }

        if (allowedRoles.includes("HOST")) {
          return res.status(403).json({
            success: false,
            message: "Your Host authorization is currently inactive",
          });
        }
      }
    } else if (allowedRoles.includes(userRole)) {
      return next();
    }

    return res.status(403).json({
      success: false,
      message: "You do not have permission to perform this action",
    });
  };
};

module.exports = authorize;