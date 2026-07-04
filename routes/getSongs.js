const express = require("express");
const searchByGenre = require("../spotify/searchByGenre");

const router = express.Router();

router.get("/:genre", async (req, res) => {
  try {
    const { genre } = req.params;

    const songs = await searchByGenre(genre);

    res.json({
      message: "Songs fetched from Spotify",
      data: songs,
    });
  } catch (err) {
    console.error("Spotify songs error:", err.response?.data || err.message);

    res.status(500).json({
      message: "Could not fetch songs from Spotify",
      error: err.response?.data || err.message,
    });
  }
});

module.exports = router;