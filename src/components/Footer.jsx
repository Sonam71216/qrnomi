import React from 'react';
import { Link } from 'react-router-dom';
import Logo from "../assets/images/qr-nomi.png";
import FooterImg from "../assets/images/footer.jpg";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="qrn-footer"  style={{ backgroundImage: `url(${FooterImg})` }}>
      <div className='container'>
        <div className="row gy-4 justify-content-between">
          <div className='col-lg-4 col-md-6'>
            <Link to="/" className="qrn-footer-brand mb-5">
            <img src={Logo} alt="" />
            </Link>
            <p className="text-secondary mb-3" style={{ maxWidth: '320px', lineHeight: 1.65 }}>
              Fast, clean QR code generator and scanner for links, vCards, Wi-Fi, contacts,
              events, PDFs, images, and more.
            </p>
          </div>

         <div className='col-lg-4 col-md-6'>
            <div className="qrn-footer-heading">Navigation</div>
            <ul className="qrn-footer-list">
              <li>
                <Link to="/" className="qrn-footer-link">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/createqr" className="qrn-footer-link">
                  Create QR
                </Link>
              </li>
              <li>
                <Link to="/scanqr" className="qrn-footer-link">
                  Scan QR
                </Link>
              </li>
            </ul>
          </div>

          <div className='col-lg-4 col-md-6'>
            <div className="qrn-footer-heading">Legal & Support</div>
            <ul className="qrn-footer-list">
              <li>
                <Link to="/privacy-policy" className="qrn-footer-link">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <a href="mailto:support@qrnomi.com" className="qrn-footer-link">
                  support@qrnomi.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="qrn-footer-bottom text-center gap-2">
          <div>© {currentYear} QR Nomi. All rights reserved.</div>
          
        </div>
      </div>
    </footer>
  );
};

export default Footer;