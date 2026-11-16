const { auth } = require("../config/firebase");
const userService = require("../modules/users/user.service");

const getBearerToken = (req) => {
  const authorization = req.headers.authorization;

  if (!authorization || !authorization.startsWith("Bearer ")) {
    return null;
  }

  return authorization.substring(7);
};

const verifyFirebaseToken = async (req, res, next) => {
  try {
    const idToken = getBearerToken(req);

    if (!idToken) {
      return res.status(401).json({
        success: false,
        message: "Authentication token is required",
      });
    }

    const decodedToken = await auth.verifyIdToken(idToken, true);

    req.firebaseUser = decodedToken;

    next();
  } catch (error) {
    console.error("Firebase authentication failed:", error.message);

    return res.status(401).json({
      success: false,
      message: "Invalid or expired authentication token",
    });
  }
};

const authenticate = async (req, res, next) => {
  try {
    const idToken = getBearerToken(req);

    if (!idToken) {
      return res.status(401).json({
        success: false,
        message: "Authentication token is required",
      });
    }

    const decodedToken = await auth.verifyIdToken(idToken, true);

    const user = await userService.getUserByFirebaseUid(decodedToken.uid);

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "User is not registered with Weekend",
      });
    }

    req.firebaseUser = decodedToken;
    req.user = user;

    next();
  } catch (error) {
    console.error("Authentication failed:", error.message);

    return res.status(401).json({
      success: false,
      message: "Invalid or expired authentication token",
    });
  }
};

module.exports = authenticate;
module.exports.verifyFirebaseToken = verifyFirebaseToken;