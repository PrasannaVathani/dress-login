// server.js
const express = require("express");
const path = require("path");

const app = express();

// Serve all static files (HTML, CSS, images, JS)
app.use(express.static(path.join(__dirname)));

// Route for home page (login)
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

// Route for signup page
app.get("/signup", (req, res) => {
  res.sendFile(path.join(__dirname, "signup.html"));
});

// Start the server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});
