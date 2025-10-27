import React from "react";

function ShowtimeSelection({ selectedMovie, onSelect }) {
  return (
    <div className="container">
      <h1>Showtimes for {selectedMovie.title} 🎥</h1>
      <select onChange={(e) => onSelect(e.target.value)}>
        <option value="">Select a showtime</option>
        {selectedMovie.showtimes.map((time, index) => (
          <option key={index} value={time}>{time}</option>
        ))}
      </select>
    </div>
  );
}

export default ShowtimeSelection;
