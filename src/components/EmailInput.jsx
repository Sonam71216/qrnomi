import React, { useEffect, useState } from "react";
import { isValidEmail, emailSuggestion } from "../utils/validators";

function EmailInput({ label, field, formData, updateField, placeholder }) {
  const [touched, setTouched] = useState(false);
  const value = formData[field] ?? "";

  // Clear dabane par field khali ho to touched reset ho jaye
  useEffect(() => {
    if (!value) setTouched(false);
  }, [value]);

  const invalid = touched && value.trim() !== "" && !isValidEmail(value);
  const suggestion = isValidEmail(value) ? emailSuggestion(value) : "";

  return (
    <div className="qr-field">
      <label htmlFor={field}>{label}</label>
      <input
        id={field}
        className={"form-control" + (invalid ? " is-invalid" : "")}
        type="text"
        inputMode="email"
        autoComplete="email"
        placeholder={placeholder}
        value={value}
        onChange={(e) => updateField(field, e.target.value.replace(/\s/g, ""))}
        onBlur={() => setTouched(true)}
      />

      {invalid && (
        <small className="field-error">
          Enter a valid email, e.g. name@example.com
        </small>
      )}

      {suggestion && (
        <small className="field-hint">
          Did you mean{" "}
          <button type="button" onClick={() => updateField(field, suggestion)}>
            {suggestion}
          </button>
          ?
        </small>
      )}
    </div>
  );
}

export default EmailInput;