import React from "react";

export default function Summary({ paymentMethod, address, onEditPayment, onEditAddress }) {
  return (
    <div style={{ border: "1px solid #ddd", padding: 20, borderRadius: 8 }}>
      <h2>3. Summary</h2>

      <section style={{ marginTop: 12 }}>
        <h3>Payment Method</h3>
        <p>{paymentMethod || <em>Not selected</em>}</p>
        <button onClick={onEditPayment}>Edit Payment</button>
      </section>

      <section style={{ marginTop: 16 }}>
        <h3>Shipping Address</h3>
        {address ? (
          <div>
            <p><strong>{address.fullName}</strong></p>
            <p>{address.street}</p>
            <p>{address.city}, {address.state} - {address.pincode}</p>
            <p>Phone: {address.phone}</p>
            <button onClick={onEditAddress}>Edit Address</button>
          </div>
        ) : (
          <p><em>No address saved</em></p>
        )}
      </section>
    </div>
  );
}
