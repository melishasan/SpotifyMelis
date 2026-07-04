const express = require("express");
const cors = require("cors");
require("dotenv").config();

const getSongsRouter = require("./routes/getSongs.js");
const authRouter = require("./routes/auth");

const app = express();

app.use(cors({ origin: "*" }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(express.static("public"));

app.use((err, _req, res, _next) => {
  console.error(err);

  if (err.message === "Invalid email or password") {
      return res.status(401).json({ message: err.message });
  }

  res.status(500).json({
      message: "Internal server error",
  });
});

app.get("/", (req, res) => {
  res.redirect('/login.html')
});

app.use("/auth", authRouter);
app.use("/songs", getSongsRouter);

const PORT = process.env.PORT || 3000;

const server = app.listen(PORT, () => {
  console.log(`Server listening at http://localhost:${PORT}`);
});

server.on("error", (err) => {
  console.error("Server error:", err);
});