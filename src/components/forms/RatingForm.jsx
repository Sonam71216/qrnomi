import React from "react";
function RatingForm({ formData, updateField }) {
  return (
    <div className="special-form">
      <div className="special-heading">
        <div className="special-icon">⭐</div>
        <div>
          <h4>Rating QR Code</h4>
          <p>Send customers to Google Reviews or your own feedback page.</p>
        </div>
      </div>

      <div className="qr-field">
        <label htmlFor="businessName">Business / Service Name</label>
        <input
          id="businessName"
          className="form-control"
          type="text"
          placeholder="My Business"
          value={formData.businessName}
          onChange={(e) => updateField("businessName", e.target.value)}
        />
      </div>

      <div className="rating-tabs">
        <button
          type="button"
          className={formData.ratingType === "google" ? "active" : ""}
          onClick={() => updateField("ratingType", "google")}
        >
          ⭐ Google Review
        </button>

        <button
          type="button"
          className={formData.ratingType === "custom" ? "active" : ""}
          onClick={() => updateField("ratingType", "custom")}
        >
          ✨ Custom Rating
        </button>
      </div>

      {formData.ratingType === "google" ? (
        <div className="rating-content">
          <div className="qr-field">
            <label htmlFor="reviewUrl">Google Review URL</label>
            <input
              id="reviewUrl"
              type="url"
              placeholder="https://g.page/r/your-review-link/review"
              value={formData.reviewUrl}
              onChange={(e) => updateField("reviewUrl", e.target.value)}
            />
            <small className="field-help">
              Paste the public Google review link for your business.
            </small>
          </div>

          <div className="rating-preview-card">
            <div className="stars">★★★★★</div>
            <strong>{formData.businessName || "Your Business"}</strong>
            <span>Scan to leave a Google review</span>
          </div>
        </div>
      ) : (
        <div className="rating-content">
          <div className="qr-field">
            <label htmlFor="ratingQuestion">Rating Question</label>
            <input
              id="ratingQuestion"
              type="text"
              placeholder="How was your experience?"
              value={formData.ratingQuestion}
              onChange={(e) =>
                updateField("ratingQuestion", e.target.value)
              }
            />
          </div>

          <label className="checkbox-row">
            <input
              type="checkbox"
              checked={formData.allowReview}
              onChange={(e) =>
                updateField("allowReview", e.target.checked)
              }
            />
            <span>Allow written review</span>
          </label>

          <div className="qr-field">
            <label htmlFor="thankYouMessage">Thank-you Message</label>
            <textarea
              id="thankYouMessage"
              rows="3"
              placeholder="Thank you for your feedback!"
              value={formData.thankYouMessage}
              onChange={(e) =>
                updateField("thankYouMessage", e.target.value)
              }
            />
          </div>

          <div className="qr-field">
            <label htmlFor="customRatingUrl">
              Public Custom Rating Page URL
            </label>
            <input
              id="customRatingUrl"
              type="url"
              placeholder="https://yourwebsite.com/rating"
              value={formData.customRatingUrl}
              onChange={(e) =>
                updateField("customRatingUrl", e.target.value)
              }
            />
            <small className="field-help">
              Your custom rating form needs to be hosted online. This frontend
              generates the QR link; it does not store customer responses.
            </small>
          </div>

          <div className="rating-preview-card">
            <div className="stars">★★★★★</div>
            <strong>{formData.ratingQuestion || "How was your experience?"}</strong>
            <span>
              {formData.allowReview
                ? "Rating + written review enabled"
                : "Rating only"}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}

export default RatingForm;
