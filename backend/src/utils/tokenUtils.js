const jwt = require('jsonwebtoken');
const { jwt: jwtConfig } = require('../config/environment');

const generateToken = (userId, email) => {
  return jwt.sign(
    { id: userId, email },
    jwtConfig.secret,
    { expiresIn: jwtConfig.expire }
  );
};

const verifyToken = (token) => {
  try {
    return jwt.verify(token, jwtConfig.secret);
  } catch (error) {
    return null;
  }
};

const decodeToken = (token) => {
  return jwt.decode(token);
};

module.exports = {
  generateToken,
  verifyToken,
  decodeToken,
};
