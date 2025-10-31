import React, { useState } from "react";

export default function PaymentMethod({ selected = "", onSelect, onNext }) {
  const [choice, setChoice] = useState(selected);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!choice) {
      alert("Please select a payment method.");
      return;
    }
    onSelect(choice);
    onNext();
  };

  return (
    <form onSubmit={handleSubmit} style={{ border: "1px solid #ddd", padding: 20, borderRadius: 8 }}>
      <h2>1. Payment Method Selection</h2>

      <div style={{ marginTop: 12 }}>
        <label style={{ display: "block", marginBottom: 8 }}>
          <input
            type="radio"
            name="payment"
            value="Cash on Delivery"
            checked={choice === "Cash on Delivery"}
            onChange={(e) => setChoice(e.target.value)}
          />{" "}
          Cash on Delivery
        </label>

        <label style={{ display: "block", marginBottom: 8 }}>
          <input
            type="radio"
            name="payment"
            value="UPI"
            checked={choice === "UPI"}
            onChange={(e) => setChoice(e.target.value)}
          />{" "}
          UPI
        </label>

        <label style={{ display: "block", marginBottom: 8 }}>
          <input
            type="radio"
            name="payment"
            value="Debit/Credit Card"
            checked={choice === "Debit/Credit Card"}
            onChange={(e) => setChoice(e.target.value)}
          />{" "}
          Debit/Credit Card
        </label>
      </div>

      <div style={{ marginTop: 18 }}>
        <button type="submit">Next</button>
      </div>
    </form>
  );
}
