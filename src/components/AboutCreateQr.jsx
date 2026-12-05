import React from "react";
import { Link } from "react-router-dom";
import CreateqrImg from "../assets/images/createqr-img01.png";
import ScrollSection from '../components/ScrollSection';
import Check from '../assets/images/icons/check-icon.svg'

const qrPoints = [
 "Multiple QR Types",
  "Custom Colors & Frames",
  "Center Logo Support",
  "High-Resolution Exports",
  "Instant Live Preview",
  "Fast & No Clutter",
];

const AboutCreateQr = () => {
  return (
    <>
    <section className="createqr-sec bg-white pd-120" id="createQR">
      <div className="container">
        <div className="row align-items-center g-4">
          <div className="col-md-6">
             <ScrollSection  className="qrn-reveal--left">
            <div className="aboutqr-img">
              <img
                src={CreateqrImg}
                alt="QR code generator preview"
                className="img-fluid rounded-3"
              />
            </div> 
            </ScrollSection>
          </div>

          <div className="col-md-6">
            <ScrollSection  className="qrn-reveal--right">
            <div className="section-heading mb-3">
              <span className="eyebrow">QR GENERATOR</span>
              <h2 className="mt-1">Create Custom QR Codes in Seconds</h2>
              <p className="text-muted">
                Turn any link, menu, PDF, or image into a scannable QR code
                tailored to your brand—ready for both print and digital use.
              </p>
            </div>
</ScrollSection>
 <ScrollSection  className="qrn-reveal--right qrn-delay-2">
            <div className="row g-3 my-3">
              {qrPoints.map((point, index) => (
                <div key={index} className="col-sm-6">
                  <div className="d-flex align-items-center gap-2">
                    <span
                      className="d-inline-flex align-items-center justify-content-center flex-shrink-0"
                    >
                      <img src={Check} alt="" />
                    </span>
                    <span className="text-secondary small">
                      {point}
                    </span>
                  </div>
                </div>
              ))}
            </div>
</ScrollSection>
 <ScrollSection  className="qrn-reveal--right qrn-delay-3">
            <Link
              to="/create"
              className="btn btn-danger fw-semibold mt-4"
            >
              Create QR Code
            </Link>
            </ScrollSection>
          </div>
        </div>
      </div>
    </section>
    </>
  );
};

export default AboutCreateQr;