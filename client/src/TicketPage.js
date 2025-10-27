import React from "react";
import { jsPDF } from "jspdf";

function TicketPage({ selectedMovie, selectedShowtime, onReturnHome }) {
  const generatePDF = () => {
    const doc = new jsPDF();
    doc.setFont("helvetica", "bold");
    doc.setFontSize(18);
    doc.text("🎟 Movie Ticket", 20, 20);
    doc.setFontSize(14);
    doc.text(`Movie: ${selectedMovie.title}`, 20, 40);
    doc.text(`Showtime: ${selectedShowtime}`, 20, 50);
    doc.text("Venue: THAKUR IMX", 20, 60);
    doc.text("Enjoy Your Show! 🍿", 20, 80);
    doc.save("Movie_Ticket.pdf");
  };

  return (
    <div className="container">
      <h2>🎟 Your Ticket</h2>
      <div className="ticket-card">
        <p><b>Movie:</b> {selectedMovie.title}</p>
        <p><b>Showtime:</b> {selectedShowtime}</p>
        <p><b>Venue:</b> THAKUR IMX</p>
      </div>
      <button onClick={generatePDF}>Download Ticket (PDF)</button>
      <button onClick={onReturnHome} className="return-home">Book Another Movie</button>
    </div>
  );
}

export default TicketPage;
