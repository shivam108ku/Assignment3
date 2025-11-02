const bcrypt = require('bcryptjs');
const { bcrypt: bcryptConfig } = require('../config/environment');

const hashPassword = async (password) => {
  return await bcrypt.hash(password, bcryptConfig.rounds);
};

const comparePassword = async (password, hashedPassword) => {
  return await bcrypt.compare(password, hashedPassword);
};

module.exports = {
  hashPassword,
  comparePassword,
};
