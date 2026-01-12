const fetch = require("node-fetch");
const jwt = require("jsonwebtoken");
const express = require("express");
const cors = require("cors");

const app = express();
const JWT_SECRET = "itunes-secret-key";
const PORT = 8080;

// Middleware
app.use(cors());
app.use(express.json());

// Health check route
app.get("/api/health", (req, res) => {
  res.json({ ok: true });
});

// Issue JWT token
app.post("/api/token", (req, res) => {
  const token = jwt.sign({}, JWT_SECRET);
  res.json({ token });
});

function verifyToken(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({ error: "Token missing!" });
  }

  const token = authHeader.split(" ")[1];

  if (!token) {
    return res.status(401).json({ error: "Token missing!" });
  }

  jwt.verify(token, JWT_SECRET, (err, decoded) => {
    if (err) {
      return res.status(403).json({ error: "Invalid token!" });
    }

    req.user = decoded;
    next();
  });
}

app.get("/api/protected", verifyToken, (req, res) => {
  res.json({ message: "JWT verified" });
});

app.get("/api/search", verifyToken, async (req, res) => {
  const query = req.query.term;
  const mediaType = req.query.media || "all";

  if (!query) {
    return res.status(400).json({ error: "Search term is required." });
  }

  try {
    let url = `https://itunes.apple.com/search?term=${encodeURIComponent(
      query
    )}&entity=album&limit=20`;
    if (mediaType !== "all") {
      url += `&media=${encodeURIComponent(mediaType)}`;
    }
    const response = await fetch(url);
    const data = await response.json();

    const albums = data.results.map((item) => ({
      albumName: item.collectionName,
      artistName: item.artistName,
      coverImage: item.artworkUrl100,
      releaseDate: item.releaseDate,
    }));

    res.json({ results: albums });
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch data from iTunes API." });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Backend running on server 8080`);
});
