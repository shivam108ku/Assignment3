const { verifyToken } = require('../utils/tokenUtils');
const { errorResponse } = require('../utils/responses');

const authMiddleware = (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];

    if (!token) {
      return res.status(401).json(
        errorResponse('No token provided', 401)
      );
    }

    const decoded = verifyToken(token);

    if (!decoded) {
      return res.status(401).json(
        errorResponse('Invalid or expired token', 401)
      );
    }

    req.user = decoded;
    next();
  } catch (error) {
    res.status(401).json(
      errorResponse('Authentication failed', 401)
    );
  }
};

module.exports = authMiddleware;
