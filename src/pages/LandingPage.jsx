import React from "react";
import { Link } from "react-router-dom";
import Hero from "../components/Hero";
import Counts from "../components/Counts";
import About from "../components/About";
import FeatureSection from "../components/FeatureSection";
import AboutCreateQr from "../components/AboutCreateQr";
import AboutScanQr from "../components/AboutScanQr";
import FAQSection from "../components/FAQSection";
import usePageMeta from '../hooks/usePageMeta';


function LandingPage() {
  return (
    <div className="landing-page">
      {/* Hero component ke andar aap "Create QR" (/create) aur "Scan QR" (/scan) buttons rakh sakte hain */}
      <Hero />
      <Counts />
      <AboutCreateQr />
      <AboutScanQr />
      {/* Quick Action Banner */}
      

      {/*<Counts />*/}
      <About />
     
      <FeatureSection />
      <FAQSection />
    </div>
  );
}

export default LandingPage;