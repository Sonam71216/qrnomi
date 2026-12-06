import React from "react";
import Banner from "../assets/images/banner01.png"
import bannerImg from '../assets/images/banner.jpg';
import { Link } from "react-router-dom";
import ScrollSection from '../components/ScrollSection'; 

function Hero() {
  return (
    <section className="hero" style={{ backgroundImage: `url(${bannerImg})` }}>
      <div className="container">
      <div className="row align-items-center g-5">
        <div className="col-lg-8">
          <ScrollSection variant="up">
          <span className="eyebrow">SMART QR GENERATOR</span>
          <h1>
            Create professional
            <span> QR codes</span> in seconds.
          </h1>
          </ScrollSection>
          <ScrollSection variant="up" delayClass="qrn-delay-2">
          <p>
            Generate high-quality QR codes for websites, contacts, Wi-Fi,
            WhatsApp, events, PDFs, images, reviews and more.
          </p>
          </ScrollSection>
        <ScrollSection variant="up" delayClass="qrn-delay-3">
          <div className="hero-actions d-flex flex-wrap gap-2 mt-4">
            <a className="btn btn-danger qr-primary-btn" href="#createQR">
              Start Creating
            </a>
            <a className="btn btn-light qr-ghost-btn" href="#scanQR">
              Scan QR Code
            </a>
          </div>
        </ScrollSection>

        
        </div>

        <div className="col-lg-4 hero-visual">
          <ScrollSection variant="up">
          <div className="hero-card">
            <div className="fake-qr"><img src={Banner} alt="" /></div>
           
          </div>
          </ScrollSection>
        </div>
      </div>
      </div>
    </section>
  );
}

export default Hero;
