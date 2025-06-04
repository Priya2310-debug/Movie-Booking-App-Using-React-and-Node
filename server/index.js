const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());
app.use(bodyParser.json());

// 🎬 Movie List Data
const movies = [
  { id: 1, title: "Dilwale Dulhania Le Jayenge", image: "https://upload.wikimedia.org/wikipedia/en/8/80/Dilwale_Dulhania_Le_Jayenge_poster.jpg", showtimes: ["10:00 AM", "1:00 PM", "6:00 PM"] },
  { id: 2, title: "3 Idiots", image: "https://upload.wikimedia.org/wikipedia/en/d/df/3_idiots_poster.jpg", showtimes: ["11:00 AM", "2:00 PM", "7:00 PM"] },
  { id: 3, title: "Avengers: Endgame", image: "https://m.media-amazon.com/images/I/81ExhpBEbHL._AC_SL1500_.jpg", showtimes: ["9:00 AM", "12:00 PM", "5:00 PM"] },
  { id: 4, title: "Inception", image: "https://m.media-amazon.com/images/I/51sBr4IWDwL._AC_.jpg", showtimes: ["10:30 AM", "1:30 PM", "7:00 PM"] },
  { id: 5, title: "Lagaan", image: "https://upload.wikimedia.org/wikipedia/en/b/b6/Lagaan.jpg", showtimes: ["12:00 PM", "3:00 PM", "8:00 PM"] },
];

// 📌 Routes
app.get("/movies", (req, res) => res.json(movies));

app.post("/book", (req, res) => {
  const { movieId, showtime } = req.body;
  res.json({ message: `🎟️ Booking confirmed for Movie ID ${movieId} at ${showtime}` });
});

// ✅ Start Server
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
