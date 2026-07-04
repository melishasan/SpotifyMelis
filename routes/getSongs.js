const express = require("express");
const router = express.Router();

const getSongs = require("../services/getSongs");

router.get("/:genre", async (req, res, next) => {
  try {
    const result = await getSongs.getMultiple(req.params.genre);
    res.json(result);
  } catch (err) {
    console.error("Error while getting songs:", err.message);
    next(err);
  }
});

module.exports = router;