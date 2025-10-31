import React, { useState, useEffect } from "react";
import PaymentMethod from "./components/PaymentMethod";
import AddressForm from "./components/AddressForm";
import Summary from "./components/Summary";

export default function App() {
  const [step, setStep] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState(() => localStorage.getItem("paymentMethod") || "");
  const [address, setAddress] = useState(() => {
    const saved = localStorage.getItem("shippingAddress");
    return saved ? JSON.parse(saved) : null;
  });

  useEffect(() => {
    localStorage.setItem("paymentMethod", paymentMethod);
  }, [paymentMethod]);

  useEffect(() => {
    if (address) localStorage.setItem("shippingAddress", JSON.stringify(address));
  }, [address]);

  return (
    <div className="container">
      <h1>Checkout - Payment & Shipping</h1>

      {step === 1 && (
        <PaymentMethod
          selected={paymentMethod}
          onSelect={(m) => setPaymentMethod(m)}
          onNext={() => setStep(2)}
        />
      )}

      {step === 2 && (
        <AddressForm
          initial={address}
          onSave={(addr) => {
            setAddress(addr);
            setStep(3);
          }}
          onBack={() => setStep(1)}
        />
      )}

      {step === 3 && (
        <Summary
          paymentMethod={paymentMethod}
          address={address}
          onEditPayment={() => setStep(1)}
          onEditAddress={() => setStep(2)}
        />
      )}
    </div>
  );
}
