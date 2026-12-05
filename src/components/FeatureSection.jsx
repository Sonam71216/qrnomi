import React from "react";
import Fast from '../assets/images/fast-icon.svg'
import Browser from '../assets/images/browser-icon.svg'
import Qr from '../assets/images/qr-icon.svg'
import Mobile from '../assets/images/mobile-icon.svg'
import Easy from '../assets/images/easy-icon.svg'
import High from '../assets/images/high-icon.svg'
import ScrollSection from '../components/ScrollSection';

const features = [
  { icon: Fast, title: "Fast Generation", text: "Generate high-quality QR codes for websites, Wi-Fi, and vCards instantly right within your browser with our powerful, lightning-fast tool." },
  { icon: High, title: "High Definition", text: "Export razor-sharp 2K and 4K PNG files or crisp, infinitely scalable SVG vectors for print, packaging, and digital displays with zero pixelation." },
  { icon: Browser, title: "Browser Based", text: "Enjoy complete privacy as your form data remains strictly local inside your browser until you explicitly choose a sharing destination." },
  { icon: Qr, title: "Multiple QR Types", text: "Create QR codes for websites, Wi-Fi, vCards, WhatsApp, ratings, PDFs, and images, covering every sharing format you need in one place." },
  { icon: Mobile, title: "Mobile Friendly", text: "Experience a responsive interface designed to work seamlessly across desktop, tablet, and mobile whenever you create QR codes." },
  { icon: Easy, title: "Easy to Extend", text: "Leverage a component-based React architecture that simplifies customization and allows developers to add new features effortlessly time." }
];

function FeatureSection() {
  return (
    <section className="features-section bg-lightRed" id="features">
      <div className="container">
        <ScrollSection variant="up" className="qrn-delay-1">
          <div className="section-heading mb-4">
            <span className="eyebrow">FEATURES</span>
            <h2>Everything you need for QR generation</h2>
            <p>
              A clean foundation that you can later extend with scan history,
              analytics, login, cloud storage and more.
            </p>
          </div>
        </ScrollSection>
    <div className="row g-3">
  {features.map((feature, index) => (
    <div className="col-md-6 col-lg-4" key={feature.title}>
      <ScrollSection
        variant="up"
        style={{ transitionDelay: `${index * 90}ms`, animationDelay: `${index * 90}ms` }}
      >
        <article className="feature-card m-1">
          <div className="feature-icon">
            <img src={feature.icon} alt={feature.title} />
          </div>
          <h3>{feature.title}</h3>
          <p>{feature.text}</p>
        </article>
      </ScrollSection>
    </div>
  ))}
</div>
       </div>
    </section >
  );
}

export default FeatureSection;
