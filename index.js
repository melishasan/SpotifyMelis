const express = require("express");
const cors = require("cors");
require("dotenv").config();

const getSongsRouter = require("./routes/getSongs.js");

const app = express();

app.use(cors({ origin: "*" }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.json({ message: "Server is running" });
});

app.use("/songs", getSongsRouter);

app.use(express.static("public"));

const PORT = process.env.PORT || 3000;

const server = app.listen(PORT, () => {
  console.log(`Server listening at http://localhost:${PORT}`);
});

server.on("error", (err) => {
  console.error("Server error:", err);
});