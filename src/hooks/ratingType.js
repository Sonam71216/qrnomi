function getRatingQRValue(formData) {
  const mode = formData.ratingType || "google";

  if (mode === "google") {
    return (formData.reviewUrl || "").trim();
  }

  // Agar user ne external customRatingUrl diya hai toh wahi use karein, warna built-in /rate page
  if (formData.customRatingUrl && formData.customRatingUrl.trim()) {
    return formData.customRatingUrl.trim();
  }

  const params = new URLSearchParams({
    biz: (formData.businessName || "Your Business").trim(),
    q: (formData.ratingQuestion || "How was your experience?").trim(),
    review: formData.allowReview ? "1" : "0",
    thanks: (formData.thankYouMessage || "Thank you for your feedback!").trim(),
  });

  return `https://qrnomi.com/rate?${params.toString()}`;
}