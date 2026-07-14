const express = require("express");

const {
  registerUser,
  loginUser,
  getProfile,
  logoutUser,
} = require("../controllers/auth.controller");

const protect = require("../middleware/auth.middleware");

const validate = require("../middleware/validation.middleware");

const {
  registerValidation,
  loginValidation,
} = require("../validations/auth.validation");

const router = express.Router();

router.post("/register", registerValidation, validate, registerUser);
router.post("/login", loginValidation, validate, loginUser);
router.post("/logout", protect, logoutUser);
router.get("/profile", protect, getProfile);

module.exports = router;
