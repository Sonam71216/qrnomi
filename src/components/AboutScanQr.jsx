import React from "react";
import { Link } from "react-router-dom";
import CreateqrImg from "../assets/images/scan-img01.png";
import ScrollSection from '../components/ScrollSection'; 
import Check from '../assets/images/icons/check-icon.svg'

const qrPoints = [
  "Point & Open",
  "No App Needed",
  "Menus, Links & PDFs",
  "Works on Print & Screens",
  "Fast Camera Focus",
  "Built for Everyday Use",
];

const AboutScanQr = () => {
  return (
    <section className="scanqr-sec pd-120 bg-lightRed" id="scanQR">
      <div className="container">
        <div className="row align-items-center g-4">
         
          <div className="col-md-6">
             <ScrollSection  className="qrn-reveal--left">
            <div className="section-heading mb-3">
              <span className="eyebrow">INSTANT SCANNING</span>
              <h2 className="mt-1">Scan QR Code</h2>
              <p className="text-muted">
                Point any smartphone camera at a QR code to open links, view menus, check files, or access details right away—no extra app required.
              </p>
            </div>
            </ScrollSection>
 <ScrollSection  className="qrn-reveal--left qrn-delay-2">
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
<ScrollSection  className="qrn-reveal--left qrn-delay-3">
            <Link
              to="/scan"
              className="btn btn-danger mt-4"
            >
              Create QR Code
            </Link> 
            </ScrollSection>
          </div>
           <div className="col-md-6">
            <ScrollSection  className="qrn-reveal--right">
            <div className="aboutqr-img">
              <img
                src={CreateqrImg}
                alt="QR code generator preview"
                className="img-fluid rounded-3"
              />
            </div>
            </ScrollSection>
          </div>

        </div>
      </div>
    </section>
    
  );
};

export default AboutScanQr;