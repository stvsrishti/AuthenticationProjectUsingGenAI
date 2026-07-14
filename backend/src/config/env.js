require("dotenv").config();

module.exports = {
  port: process.env.PORT,
  mongoUri: process.env.MONGODB_URI,
  jwtSecret: process.env.JWT_SECRET,
  jwtExpiresIn: process.env.JWT_EXPIRES_IN,
  cookieExpiresIn: Number(process.env.COOKIE_EXPIRES_IN || 7),
  nodeEnv: process.env.NODE_ENV,
};