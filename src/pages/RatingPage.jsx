import React, { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";

function RatingPage() {
  const [searchParams] = useSearchParams();

  const config = useMemo(() => {
    return {
      biz: searchParams.get("biz") || "Your Business",
      question: searchParams.get("q") || "How was your experience?",
      allowReview: searchParams.get("review") === "1",
      thanks: searchParams.get("thanks") || "Thank you for your feedback!",
    };
  }, [searchParams]);

  const [selectedStars, setSelectedStars] = useState(0);
  const [hoverStars, setHoverStars] = useState(0);
  const [comment, setComment] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!selectedStars) return;
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="rating-page">
        <div className="rating-card">
          <div className="rating-badge">★ {selectedStars} / 5</div>
          <h2>{config.thanks}</h2>
          <p>{config.biz}</p>
          {config.allowReview && comment.trim() && (
            <div className="submitted-comment">“{comment.trim()}”</div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="rating-page">
      <form className="rating-card" onSubmit={handleSubmit}>
        <span className="rating-biz">{config.biz}</span>
        <h1>{config.question}</h1>

        <div className="star-picker" role="group" aria-label="Star rating">
          {[1, 2, 3, 4, 5].map((star) => {
            const active = star <= (hoverStars || selectedStars);
            return (
              <button
                key={star}
                type="button"
                className={active ? "star-btn active" : "star-btn"}
                onMouseEnter={() => setHoverStars(star)}
                onMouseLeave={() => setHoverStars(0)}
                onClick={() => setSelectedStars(star)}
              >
                ★
              </button>
            );
          })}
        </div>

        {config.allowReview && (
          <div className="rating-field">
            <label htmlFor="customerReview">Write a review (Optional)</label>
            <textarea
              id="customerReview"
              rows="3"
              placeholder="Share your experience..."
              value={comment}
              onChange={(e) => setComment(e.target.value)}
            />
          </div>
        )}

        <button
          type="submit"
          className="rating-submit-btn"
          disabled={!selectedStars}
        >
          Submit Rating
        </button>
      </form>
    </div>
  );
}

export default RatingPage;