import React from "react";

function PhoneInput({ label, field, formData, updateField }) {
  const onDigits = (e) => {
    const digits = e.target.value.replace(/\D/g, "").slice(0, 15);
    updateField(field, digits);
  };

  return (
    <div className="qr-field">
      <label htmlFor={field}>{label}</label>
      <input
        id={field}
        className="form-control"
        type="tel"
        inputMode="numeric"
        placeholder="Enter mobile number"
        value={formData[field] || ""}
        maxLength={15}
        onChange={onDigits}
      />
    </div>
  );
}

export default PhoneInput;