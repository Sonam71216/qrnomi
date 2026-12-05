import React, { useState } from "react";
import faq from '../assets/images/faq.png'
import ScrollSection from '../components/ScrollSection';

const faqData = [
  {
    question: "Is QR Nomi free to use, and do my scans stay private?",
    answer:
      "Yes. Both QR code generation and scanning run directly inside your browser with zero server uploads of your scanned images or personal details, keeping your data private on your device.",
  },
  {
    question: "Which QR code types and customization options are supported?",
    answer:
      "QR Nomi supports creating QR codes for websites, phone numbers, emails, plain text, contacts/vCards, locations, social platforms, SMS, events, Wi-Fi, WhatsApp, ratings, PDFs, and images. You can customize colors, sizes, and add logos before previewing and downloading or sharing your QR code.",
  },
  {
    question: "How can I scan a QR code on the Scan QR page?",
    answer:
      "Go to the Scan QR page, choose either live camera scanning (Start Camera / Scan Image) or Upload QR to pick an existing image file from your device. Once detected, the decoded result appears immediately so you can open links, copy text, or save contacts.",
  },
  {
    question: "Why isn't my camera starting when I click Start Camera?",
    answer:
      "Your browser needs camera permission to access your webcam or phone camera. Check the address bar or browser site settings to ensure camera access is allowed for the site, close any other app currently using the camera, and reload the page if needed.",
  },
  {
    question: "Can I view my recently scanned QR codes again?",
    answer:
      "Yes, you can check your recent scan activity in the History section during your session to revisit links, text, or contact details without rescanning—unless you clear your browser storage or history.",
  },
  {
    question: "What image formats and file sizes work best for scanning and exporting?",
    answer:
      "For scanning uploaded images, standard formats like PNG, JPG/JPEG, and WEBP work reliably when the QR code is sharp, well-lit, and not heavily cropped or blurry. For exporting and sharing generated codes, high-contrast images at a clear resolution (such as 300px or higher) scan most dependably across devices.",
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFaq = (index) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section className="faq-section pd-120">
      <div className="container">
        <div className="row align-items-center g-5">
          {/* Left Column: Image + Offset Teal Accent + Overlay Card */}
          <div className="col-lg-5">
            <div className="faq-image-wrapper">
              <div className="faq-image-accent" aria-hidden="true"></div>
              <img
                src={faq}
                alt="Consultation"
                className="faq-main-image"
              />
              <div className="faq-overlay-card">
                <h4 className="faq-overlay-title">Still Have Questions?</h4>
                <p className="faq-overlay-text">
                  Need help creating or scanning a QR code? Reach out to our team for quick
                  guidance and support.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Heading + Interactive Accordion */}
          <div className="col-lg-7">
            <div className="faq-content ps-lg-4">
              <div className="section-heading mb-3">
                <span className="eyebrow">FAQ</span>
                <h2 className=" mt-1">Frequently asked questions</h2>
                <p className="text-muted">
                  Quick answers about creating custom QR codes, scanning via camera or image
                  upload, and browser-based privacy.
                </p>
              </div>

           <div className="faq-list">
  {faqData.map((item, index) => {
    const isOpen = openIndex === index;
    return (
      <ScrollSection
        key={item.question || index}
        variant="up"
        style={{
          transitionDelay: `${index * 80}ms`,
          animationDelay: `${index * 80}ms`,
        }}
      >
        <div className={`faq-item ${isOpen ? "is-open" : ""}`}>
          <button
            type="button"
            className="faq-question-btn"
            onClick={() => toggleFaq(index)}
            aria-expanded={isOpen}
          >
            <span className="faq-chevrons" aria-hidden="true">
              »
            </span>
            <span className="faq-question-text">{item.question}</span>
          </button>

          <div className="faq-answer-wrapper">
            <div className="faq-answer-inner">
              <p className="faq-answer-text">{item.answer}</p>
            </div>
          </div>
        </div>
      </ScrollSection>
    );
  })}
</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}