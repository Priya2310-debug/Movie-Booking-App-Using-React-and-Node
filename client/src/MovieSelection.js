import React from "react";

function MovieSelection({ movies, onSelect }) {
  return (
    <div className="container">
      <h1>Select Your Movie 🍿</h1>
      <div className="movie-list">
        {movies.map((movie) => (
          <div className="card" key={movie.id} onClick={() => onSelect(movie)}>
            <img src={movie.image} alt={movie.title} />
            <p>{movie.title}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MovieSelection;
