import React from "react";
import PDFForm from "./forms/PDFForm";
import ImageForm from "./forms/ImageForm";
import RatingForm from "./forms/RatingForm";
import PhoneInput from "./PhoneInput";
import EmailInput from "./EmailInput";

const input = (label, field, formData, updateField, props = {}) => (
  <div className="qr-field">
    <label htmlFor={field}>{label}</label>
    <input
      className="form-control"
      id={field}
      value={formData?.[field] ?? ""}
      onChange={(e) => updateField(field, e.target.value)}
      {...props}
    />
  </div>
);

function QRForm({ qrType, formData = {}, updateField, error }) {
  const renderForm = () => {
    switch (qrType) {
      case "website":
        return (
          <div className="form-grid-full">
            {input("Website URL", "website", formData, updateField, {
              type: "url",
              placeholder: "https://example.com"
            })}
          </div>
        );

      case "phone":
        return (
          <div className="form-grid-full">
            <PhoneInput label="Phone Number" field="phone" formData={formData} updateField={updateField} />
          </div>
        );

      case "email":
        return (
          <div className="form-grid">
            <EmailInput
              label="Email Address"
              field="email"
              formData={formData}
              updateField={updateField}
              placeholder="hello@example.com"
            />
            {input("Subject", "emailSubject", formData, updateField, {
              type: "text",
              placeholder: "Hello from QRStudio"
            })}
            <div className="qr-field full">
              <label htmlFor="emailMessage">Message</label>
              <textarea
                className="form-control"
                id="emailMessage"
                rows="5"
                placeholder="Write your email message..."
                value={formData.emailMessage ?? ""}
                onChange={(e) => updateField("emailMessage", e.target.value)}
              />
            </div>
          </div>
        );

      case "text":
        return (
          <div className="form-grid">
            <div className="qr-field full">
              <label htmlFor="text">Text</label>
              <textarea
                className="form-control"
                id="text"
                rows="7"
                placeholder="Enter any text..."
                value={formData.text ?? ""}
                onChange={(e) => updateField("text", e.target.value)}
              />
            </div>
          </div>
        );

      case "contact":
        return (
          <div className="form-grid">
            {input("Full Name", "contactName", formData, updateField, {
              type: "text",
              placeholder: "John Doe"
            })}
            <PhoneInput label="Phone Number" field="contactPhone" formData={formData} updateField={updateField} />
            <EmailInput
              label="Email"
              field="contactEmail"
              formData={formData}
              updateField={updateField}
              placeholder="john@example.com"
            />
          </div>
        );

      case "vcard":
        return (
          <div className="form-grid">
            {input("First Name", "firstName", formData, updateField, {
              type: "text",
              placeholder: "John"
            })}
            {input("Last Name", "lastName", formData, updateField, {
              type: "text",
              placeholder: "Doe"
            })}
            {input("Company", "company", formData, updateField, {
              type: "text",
              placeholder: "ABC Company"
            })}
            {input("Job Title", "jobTitle", formData, updateField, {
              type: "text",
              placeholder: "Manager"
            })}
            <PhoneInput label="Phone" field="vcardPhone" formData={formData} updateField={updateField} />
            <EmailInput
              label="Email"
              field="vcardEmail"
              formData={formData}
              updateField={updateField}
              placeholder="john@example.com"
            />
            {input("Website", "websiteUrl", formData, updateField, {
              type: "url",
              placeholder: "https://example.com"
            })}
            {input("Address", "address", formData, updateField, {
              type: "text",
              placeholder: "New Delhi, India"
            })}
          </div>
        );

           case "location": {
        const handleUseCurrentLocation = () => {
          if (!navigator.geolocation) {
            updateField("locationError", "Geolocation is not supported in this browser.");
            return;
          }

          navigator.geolocation.getCurrentPosition(
            (pos) => {
              updateField("latitude", String(pos.coords.latitude.toFixed(6)));
              updateField("longitude", String(pos.coords.longitude.toFixed(6)));
              updateField("locationError", "");
            },
            () => {
              updateField("locationError", "Could not fetch current location. Enter coordinates manually.");
            }
          );
        };

        const handleMapsUrlChange = (rawUrl) => {
          updateField("locationUrl", rawUrl);

          // Matches @28.6129,77.2295 or ?q=28.6129,77.2295 or /search/28.6129,77.2295
          const match = rawUrl.match(/(-?\d+\.\d+)\s*,\s*(-?\d+\.\d+)/);
          if (match) {
            updateField("latitude", match[1]);
            updateField("longitude", match[2]);
          }
        };

        return (
          <div className="form-grid">
            {input("Location Name", "locationName", formData, updateField, {
              type: "text",
              placeholder: "India Gate"
            })}
            {input("Latitude", "latitude", formData, updateField, {
              type: "number",
              step: "any",
              placeholder: "28.6129"
            })}
            {input("Longitude", "longitude", formData, updateField, {
              type: "number",
              step: "any",
              placeholder: "77.2295"
            })}
            <div className="qr-field full">
              <label htmlFor="locationUrl">Google Maps Link (Optional auto-fill)</label>
              <input
                className="form-control"
                id="locationUrl"
                type="url"
                placeholder="Paste Google Maps URL with coordinates..."
                value={formData.locationUrl ?? ""}
                onChange={(e) => handleMapsUrlChange(e.target.value)}
              />
            </div>
            <div className="qr-field full">
              <button
                type="button"
                className="btn btn-outline-secondary"
                onClick={handleUseCurrentLocation}
              >
                Use Current Location
              </button>
            </div>
          </div>
        );
      }


      case "social":
        return (
          <div className="form-grid">
            <div className="qr-field">
              <label htmlFor="socialPlatform">Platform</label>
              <select
                className="form-select"
                id="socialPlatform"
                value={formData.socialPlatform ?? "Instagram"}
                onChange={(e) => updateField("socialPlatform", e.target.value)}
              >
                <option>Instagram</option>
                <option>Facebook</option>
                <option>YouTube</option>
                <option>LinkedIn</option>
                <option>X</option>
                <option>TikTok</option>
                <option>Other</option>
              </select>
            </div>

            {input("Profile URL", "socialUrl", formData, updateField, {
              type: "url",
              placeholder: "https://instagram.com/yourprofile"
            })}
          </div>
        );

      case "sms":
        return (
          <div className="form-grid-full">
            <PhoneInput label="Phone Number" field="smsPhone" formData={formData} updateField={updateField} />
            <div className="qr-field full">
              <label htmlFor="smsMessage">SMS Message</label>
              <textarea
                className="form-control"
                id="smsMessage"
                rows="5"
                placeholder="Write your SMS..."
                value={formData.smsMessage ?? ""}
                onChange={(e) => updateField("smsMessage", e.target.value)}
              />
            </div>
          </div>
        );

      case "event":
        return (
          <div className="form-grid">
            {input("Event Name", "eventName", formData, updateField, {
              type: "text",
              placeholder: "Annual Meeting"
            })}
            {input("Event Location", "eventLocation", formData, updateField, {
              type: "text",
              placeholder: "Conference Hall"
            })}
            {input("Start Date", "eventStartDate", formData, updateField, {
              type: "date"
            })}
            {input("Start Time", "eventStartTime", formData, updateField, {
              type: "time"
            })}
            {input("End Date", "eventEndDate", formData, updateField, {
              type: "date"
            })}
            {input("End Time", "eventEndTime", formData, updateField, {
              type: "time"
            })}
            <div className="qr-field full">
              <label htmlFor="eventDescription">Description</label>
              <textarea
                className="form-control"
                id="eventDescription"
                rows="5"
                placeholder="Event details..."
                value={formData.eventDescription ?? ""}
                onChange={(e) => updateField("eventDescription", e.target.value)}
              />
            </div>
          </div>
        );

      case "wifi":
        return (
          <div className="form-grid">
            {input("Network Name / SSID", "wifiName", formData, updateField, {
              type: "text",
              placeholder: "My Wi-Fi"
            })}

            <div className="qr-field">
              <label htmlFor="wifiSecurity">Security</label>
              <select
                className="form-select"
                id="wifiSecurity"
                value={formData.wifiSecurity ?? "WPA"}
                onChange={(e) => updateField("wifiSecurity", e.target.value)}
              >
                <option value="WPA">WPA/WPA2/WPA3</option>
                <option value="WEP">WEP</option>
                <option value="nopass">No Password</option>
              </select>
            </div>

            {formData.wifiSecurity !== "nopass" &&
              input("Password", "wifiPassword", formData, updateField, {
                type: "password",
                placeholder: "Wi-Fi password"
              })}

            <label className="checkbox-row full form-check">
              <input
                className="form-check-input"
                type="checkbox"
                checked={Boolean(formData.wifiHidden)}
                onChange={(e) => updateField("wifiHidden", e.target.checked)}
              />
              <span>Hidden network</span>
            </label>
          </div>
        );

           case "whatsapp":
        return (
          <div className="form-grid-full">
            <div className="qr-field full">
              <label htmlFor="whatsappNumber">WhatsApp Number</label>
              <input
                className="form-control"
                id="whatsappNumber"
                type="tel"
                inputMode="numeric"
                pattern="[0-9]*"
                placeholder="e.g. 9876543210"
                value={formData.whatsappNumber ?? ""}
                onChange={(e) => {
                  const digitsOnly = e.target.value.replace(/\D/g, "");
                  updateField("whatsappNumber", digitsOnly);
                }}
              />
            </div>
            <div className="qr-field full">
              <label htmlFor="whatsappMessage">Pre-filled Message</label>
              <textarea
                className="form-control"
                id="whatsappMessage"
                rows="5"
                placeholder="Hello, I would like to know more..."
                value={formData.whatsappMessage ?? ""}
                onChange={(e) => updateField("whatsappMessage", e.target.value)}
              />
            </div>
          </div>
        );


      case "rating":
        return <RatingForm formData={formData} updateField={updateField} />;

      case "pdf":
        return <PDFForm formData={formData} updateField={updateField} />;

      case "image":
        return <ImageForm formData={formData} updateField={updateField} />;

      default:
        return null;
    }
  };

  return (
    <div>
      {renderForm()}

      {error && (
        <div className="error-message" role="alert">
          <span>!</span>
          {error}
        </div>
      )}
    </div>
  );
}

export default QRForm;
