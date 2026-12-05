import React from 'react';
import usePageMeta from '../hooks/usePageMeta';
import Error from "../assets/images/qrnomi-404.png";


const NotFound = () => {
  return (
    <main className="qrn-page qrn-404-wrap">
      <div className="container text-center">
        <div className="qrn-404-badge">
          <img src={Error} alt="" />
        </div>

        <div className="qrn-highlight-label">Broken Link or Invalid Route</div>
        <h1 className="fw-bold mb-3">QR Nomi • Page Not Found</h1>
        <p className="text-secondary mb-4">
          This link or QR destination could not be found
        </p>
        <p className="text-secondary mb-4">
       The page may have been moved, the URL might contain a typo, or the QR
            code you scanned may now point to a different destination.
        </p>

    
      </div>
    </main>
  );
};

export default NotFound;