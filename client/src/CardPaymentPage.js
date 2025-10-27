import React, { useState } from "react";

function CardPaymentPage({ selectedMovie, selectedShowtime, onPaymentSuccess }) {
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");

  const handlePayment = () => {
    if (cardNumber.length === 16 && expiry && cvv.length === 3) {
      alert("✅ Payment Successful! Redirecting to ticket...");
      onPaymentSuccess();
    } else {
      alert("❌ Please enter valid payment details.");
    }
  };

  return (
    <div style={{
      maxWidth: "500px",
      margin: "0 auto",
      padding: "30px",
      backgroundColor: "#fff",
      borderRadius: "15px",
      boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
      color: "#000"
    }}>
      <h2 style={{ color: "#ff512f", marginBottom: "10px", textAlign: "center" }}>
        💳 Payment for <span style={{ color: "#2a5298" }}>{selectedMovie.name}</span>
      </h2>
      
      {/* Movie description added below the name */}
      <p style={{ color: "#444", fontSize: "1rem", textAlign: "center", marginBottom: "20px" }}>
        {selectedMovie.description}
      </p>

      <p style={{ marginBottom: "20px", fontWeight: "bold", textAlign: "center" }}>
        ⏳ Showtime: {selectedShowtime}
      </p>

      <form style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
        <label>
          Card Number
          <input
            type="text"
            placeholder="💳 1234 5678 9012 3456"
            value={cardNumber}
            onChange={(e) => setCardNumber(e.target.value)}
            maxLength={16}
            style={inputStyle}
          />
        </label>

        <label>
          Expiry Date
          <input
            type="text"
            placeholder="📅 MM/YY"
            value={expiry}
            onChange={(e) => setExpiry(e.target.value)}
            maxLength={5}
            style={inputStyle}
          />
        </label>

        <label>
          CVV
          <input
            type="password"
            placeholder="🔒 123"
            value={cvv}
            onChange={(e) => setCvv(e.target.value)}
            maxLength={3}
            style={inputStyle}
          />
        </label>

        <button
          type="button"
          onClick={handlePayment}
          style={{
            backgroundColor: "#27ae60",
            color: "#fff",
            padding: "10px",
            fontWeight: "bold",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer"
          }}
        >
          💰 Pay Now
        </button>
      </form>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "10px",
  border: "1px solid #ccc",
  borderRadius: "8px",
  marginTop: "5px",
  fontSize: "1rem"
};

export default CardPaymentPage;
