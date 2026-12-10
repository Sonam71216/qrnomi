import React, { useEffect } from "react";

function RatingForm({ formData, updateField }) {
  const activeType = formData.ratingType || "google";

  const params = new URLSearchParams();
  if (formData.businessName?.trim()) {
    params.set("biz", formData.businessName.trim());
  }
  if (formData.ratingQuestion?.trim()) {
    params.set("q", formData.ratingQuestion.trim());
  }
  params.set("review", formData.allowReview ? "1" : "0");
  if (formData.thankYouMessage?.trim()) {
    params.set("thanks", formData.thankYouMessage.trim());
  }

  const generatedRateUrl = formData.customRatingUrl?.trim()
    ? formData.customRatingUrl.trim()
    : params.toString()
      ? `https://qrnomi.com/rate?${params.toString()}`
      : "https://qrnomi.com/rate";

  useEffect(() => {
    if (activeType === "custom" && formData.generatedRateUrl !== generatedRateUrl) {
      updateField("generatedRateUrl", generatedRateUrl);
    }
  }, [activeType, generatedRateUrl, formData.generatedRateUrl, updateField]);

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
          value={formData.businessName || ""}
          onChange={(e) => updateField("businessName", e.target.value)}
        />
      </div>

      <div className="rating-tabs">
        <button
          type="button"
          className={activeType === "google" ? "active" : ""}
          onClick={() => updateField("ratingType", "google")}
        >
          ⭐ Google Review
        </button>

        <button
          type="button"
          className={activeType === "custom" ? "active" : ""}
          onClick={() => updateField("ratingType", "custom")}
        >
          ✨ Custom Rating
        </button>
      </div>

      {activeType === "google" ? (
        <div className="rating-content">
          <div className="qr-field">
            <label htmlFor="reviewUrl">Google Review URL</label>
            <input
              id="reviewUrl"
              type="url"
              placeholder="https://g.page/r/your-review-link/review"
              value={formData.reviewUrl || ""}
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
              value={formData.ratingQuestion || ""}
              onChange={(e) => updateField("ratingQuestion", e.target.value)}
            />
          </div>

          <label className="checkbox-row">
            <input
              type="checkbox"
              checked={Boolean(formData.allowReview)}
              onChange={(e) => updateField("allowReview", e.target.checked)}
            />
            <span>Allow written review</span>
          </label>

          <div className="qr-field">
            <label htmlFor="thankYouMessage">Thank-you Message</label>
            <textarea
              id="thankYouMessage"
              rows="3"
              placeholder="Thank you for your feedback!"
              value={formData.thankYouMessage || ""}
              onChange={(e) => updateField("thankYouMessage", e.target.value)}
            />
          </div>

          <div className="qr-field">
            <label htmlFor="customRatingUrl">
              Public Custom Rating Page URL (Optional Override)
            </label>
            <input
              id="customRatingUrl"
              type="url"
              placeholder="https://yourwebsite.com/rating"
              value={formData.customRatingUrl || ""}
              onChange={(e) => updateField("customRatingUrl", e.target.value)}
            />
            <small className="field-help">
              Leave blank to automatically use the built-in qrnomi.com/rate link below.
            </small>
          </div>

          <div className="qr-field">
            <label htmlFor="generatedRateUrl">Generated Rating Link</label>
            <input
              id="generatedRateUrl"
              type="url"
              readOnly
              value={generatedRateUrl}
            />
            <small className="field-help">
              Scanning the QR code opens this link with your question, review setting, and thank-you message.
            </small>
          </div>

          <div className="rating-preview-card">
            <div className="stars">★★★★★</div>
            <strong>
              {formData.ratingQuestion || "How was your experience?"}
            </strong>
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