import React, { useState, useEffect } from "react";
import axios from "axios";
import MovieSelection from "./MovieSelection";
import ShowtimeSelection from "./ShowtimeSelection";
import CardPaymentPage from "./CardPaymentPage";
import TicketPage from "./TicketPage";

function App() {
  const [movies, setMovies] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [selectedShowtime, setSelectedShowtime] = useState("");
  const [paymentCompleted, setPaymentCompleted] = useState(false);

  useEffect(() => {
    axios.get("http://localhost:5000/movies")
      .then((response) => setMovies(response.data))
      .catch((error) => console.error("Error fetching movies:", error));
  }, []);

  const returnHome = () => {
    setSelectedMovie(null);
    setSelectedShowtime("");
    setPaymentCompleted(false);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(to right, #2c3e50, #3498db)",
        color: "#fff",
        padding: "20px",
        fontFamily: "Arial, sans-serif",
      }}
    >
      {/* Navbar Section */}
      <nav style={{
        backgroundColor: "#1a252f",
        padding: "20px",
        fontSize: "1.7rem",
        fontWeight: "bold",
        borderRadius: "10px",
        textAlign: "center",
        marginBottom: "10px",
        boxShadow: "0 4px 15px rgba(0, 0, 0, 0.3)",
      }}>
        🎬 THAKUR IMX - Movie Booking
      </nav>
      
      <nav style={{
        backgroundColor: "#273746",
        padding: "12px",
        borderRadius: "10px",
        textAlign: "center",
        marginBottom: "20px",
        boxShadow: "0 4px 10px rgba(0, 0, 0, 0.2)",
      }}>
        Created By 110-Abhishek, 64-Priyanka & 83-Aditi
      </nav>

      {/* Main Content Section */}
      <div style={{
        backgroundColor: "rgba(255, 255, 255, 0.1)",
        padding: "30px",
        borderRadius: "20px",
        maxWidth: "900px",
        margin: "0 auto",
        boxShadow: "0 6px 20px rgba(0, 0, 0, 0.3)",
        transition: "transform 0.3s ease",
      }}>
        {!selectedMovie ? (
          <MovieSelection movies={movies} onSelect={setSelectedMovie} />
        ) : !selectedShowtime ? (
          <ShowtimeSelection selectedMovie={selectedMovie} onSelect={setSelectedShowtime} />
        ) : !paymentCompleted ? (
          <CardPaymentPage
            selectedMovie={selectedMovie}
            selectedShowtime={selectedShowtime}
            onPaymentSuccess={() => setPaymentCompleted(true)}
          />
        ) : (
          <TicketPage
            selectedMovie={selectedMovie}
            selectedShowtime={selectedShowtime}
            onReturnHome={returnHome}
          />
        )}
      </div>

      {/* Footer Section */}
      <footer style={{
        textAlign: "center",
        marginTop: "40px",
        padding: "12px",
        backgroundColor: "#1a252f",
        borderRadius: "10px",
        boxShadow: "0 4px 10px rgba(0, 0, 0, 0.2)",
      }}>
        🎥 Movie Booking App © 2025 | Designed by Abhishek & Priyanka
      </footer>
    </div>
  );
}

export default App;
