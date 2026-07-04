const express = require("express");
const router = express.Router();
const authService = require("../services/auth");

router.post("/register", async (req, res) => {
  try {
    const { username, email, password } = req.body;
    const result = await authService.register(username, email, password);

    res.status(201).json(result);
  } catch (err) {
    console.error("Register error:", err);

    res.status(400).json({
      message: err.message || "Registration failed",
    });
  }
});

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const result = await authService.login(email, password);

    res.json(result);
  } catch (err) {
    console.error("Login error:", err);

    res.status(401).json({
      message: err.message || "Login failed",
    });
  }
});

module.exports = router;