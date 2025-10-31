import React, { useState } from "react";

const initialEmpty = {
  fullName: "",
  phone: "",
  street: "",
  city: "",
  state: "",
  pincode: ""
};

export default function AddressForm({ initial = null, onSave, onBack }) {
  const [form, setForm] = useState(initial || initialEmpty);
  const [submitting, setSubmitting] = useState(false);

  const update = (k, v) => setForm(prev => ({ ...prev, [k]: v }));

  const validate = () => {
    // All required
    for (const key of ["fullName","phone","street","city","state","pincode"]) {
      if (!form[key] || form[key].toString().trim() === "") {
        return `${key} is required`;
      }
    }
    // phone 10 digits numeric
    if (!/^\d{10}$/.test(form.phone)) return "Phone number must be exactly 10 digits.";
    // pincode 6 digits numeric
    if (!/^\d{6}$/.test(form.pincode)) return "Pincode must be exactly 6 digits.";
    return null;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const err = validate();
    if (err) {
      alert(err);
      return;
    }
    setSubmitting(true);
    // Simulate saving -> we immediately call onSave (no backend)
    setTimeout(() => {
      setSubmitting(false);
      onSave(form);
      alert("Address saved successfully!");
    }, 300); // tiny delay for UX
  };

  return (
    <form onSubmit={handleSubmit} style={{ border: "1px solid #ddd", padding: 20, borderRadius: 8 }}>
      <h2>2. Shipping Address</h2>

      <div style={{ display: "grid", gap: 12 }}>
        <label>
          Full Name *
          <input value={form.fullName} onChange={(e) => update("fullName", e.target.value)} />
        </label>

        <label>
          Phone Number * (10 digits)
          <input value={form.phone} onChange={(e) => update("phone", e.target.value)} inputMode="numeric" />
        </label>

        <label>
          Street Address *
          <input value={form.street} onChange={(e) => update("street", e.target.value)} />
        </label>

        <label>
          City *
          <input value={form.city} onChange={(e) => update("city", e.target.value)} />
        </label>

        <label>
          State *
          <input value={form.state} onChange={(e) => update("state", e.target.value)} />
        </label>

        <label>
          Pincode * (6 digits)
          <input value={form.pincode} onChange={(e) => update("pincode", e.target.value)} inputMode="numeric" />
        </label>
      </div>

      <div style={{ marginTop: 16 }}>
        <button type="button" onClick={onBack} style={{ marginRight: 8 }}>Back</button>
        <button type="submit" disabled={submitting}>{submitting ? "Saving..." : "Save & Continue"}</button>
      </div>
    </form>
  );
}
