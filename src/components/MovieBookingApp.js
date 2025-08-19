import React, { useState } from "react";
import "./MovieBookingApp.css";

// SeatSelector (Child)
const SeatSelector = ({ movie, seats, onSelectSeats }) => {
  const handleChange = (e) => {
    const value = Number(e.target.value);
    onSelectSeats(movie.id, value);
  };

  return (
    <div className="card">
      <h3>{movie.title}</h3>
      <p>⏰ Time: {movie.time}</p>
      <p>💵 Price: ₹{movie.price} per seat</p>
      <label>Seats: </label>
      <input
        type="number"
        min="0"
        value={seats}
        onChange={handleChange}
      />
    </div>
  );
};

// Summary (Child)
const Summary = ({ selectedMovies, confirmed }) => {
  const total = selectedMovies.reduce(
    (sum, m) => sum + m.seats * m.price,
    0
  );

  if (selectedMovies.length === 0)
    return <p className="warning">⚠ Please select at least one movie</p>;

  if (confirmed) {
    return (
      <div className="success">
        🎉 Booking Confirmed!  
        {selectedMovies.map((m) => (
          <p key={m.id}>
            <b>{m.title}</b> ({m.time}) - {m.seats} seats = ₹{m.seats * m.price}
          </p>
        ))}
        <p><b>Total:</b> ₹{total}</p>
      </div>
    );
  }

  return (
    <div className="summary">
      <h3>Booking Summary</h3>
      {selectedMovies.map((m) => (
        <p key={m.id}>
          <b>{m.title}</b> ({m.time}) - {m.seats} seats = ₹{m.seats * m.price}
        </p>
      ))}
      <h3>Total: ₹{total}</h3>
    </div>
  );
};

// Parent
const MovieBookingApp = () => {
  const movies = [
    { id: 1, title: "Avengers", time: "6:00 PM", price: 200 },
    { id: 2, title: "Inception", time: "9:00 PM", price: 180 },
    { id: 3, title: "Interstellar", time: "3:00 PM", price: 220 },
    { id: 4, title: "Joker", time: "7:30 PM", price: 150 },
  ];

  const [seats, setSeats] = useState({});
  const [confirmed, setConfirmed] = useState(false);

  // Update seats for a movie
  const handleSeatChange = (movieId, value) => {
    setSeats((prev) => ({ ...prev, [movieId]: value }));
    setConfirmed(false);
  };

  // Selected movies with seats > 0
  const selectedMovies = movies
    .map((m) => ({ ...m, seats: seats[m.id] || 0 }))
    .filter((m) => m.seats > 0);

  return (
    <div className="section">
      <h2>🎬 Movie Ticket Booking</h2>

      {/* All SeatSelectors */}
      <div className="card-list">
        {movies.map((movie) => (
          <SeatSelector
            key={movie.id}
            movie={movie}
            seats={seats[movie.id] || 0}
            onSelectSeats={handleSeatChange}
          />
        ))}
      </div>

      {/* Summary */}
      <Summary selectedMovies={selectedMovies} confirmed={confirmed} />

      {/* Confirm Button */}
      {selectedMovies.length > 0 && !confirmed && (
        <button className="confirm-btn" onClick={() => setConfirmed(true)}>
          Confirm Booking
        </button>
      )}
    </div>
  );
};

export default MovieBookingApp;
