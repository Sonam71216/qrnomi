import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import usePageMeta from '../hooks/usePageMeta';
import ScrollSection from '../components/ScrollSection';

const policySections = [
  {
    title: 'Information We Process (QR Creation & Scanning)',
    paragraphs: [
      'QR Nomi is designed as a fast, privacy-focused utility for creating and scanning QR codes. When you enter information to generate a QR code (such as URLs, text, phone numbers, emails, vCards, Wi-Fi credentials, locations, SMS, events, or ratings), that data is processed directly in your browser to render your live preview and downloadable QR output.',
      'When you use the Scan QR page, camera frames or uploaded QR images are decoded locally on your device. We do not record, store, or stream your live camera feed to external servers.'
    ]
  },
  {
    title: 'Camera & File Permissions',
    paragraphs: [
      'Camera permission is requested only when you actively start the scanner on the Scan QR page. You can revoke or manage camera permissions anytime in your browser or device settings.',
      'If you select an image or PDF file while creating or scanning a QR code, it is used only to fulfill that requested action.'
    ]
  },
  {
    title: 'Local Storage & Cookies',
    paragraphs: [
      'QR Nomi may use browser local storage to preserve helpful preferences (such as recent customization choices or UI state) for a smoother experience.',
      'We do not sell, rent, or trade your personal information or QR content to third parties.'
    ]
  },
  {
    title: 'Third-Party Links & Scanned Content',
    paragraphs: [
      'QR codes can open external websites, phone dialers, messaging apps, Wi-Fi prompts, or social profiles. Once you leave QR Nomi or visit an external link, that third party’s own privacy policy applies. Please verify unfamiliar links before opening them.'
    ]
  },
  {
    title: 'Security & User Responsibility',
    paragraphs: [
      'Anyone who scans a shared or printed QR code can read the information encoded inside it. Avoid embedding sensitive credentials or private details in publicly shared QR codes.'
    ]
  },
  {
    title: 'Policy Updates & Contact',
    paragraphs: [
      'We may update this Privacy Policy periodically as QR Nomi evolves, with the updated effective date shown at the top of this page.',
      'For privacy questions or support, contact us at support@qrnomi.com.'
    ]
  }
];

const PrivacyPolicy = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleFaq = (index) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <main className="qrn-page py-5">
      <div className='container'>
        <div className="border-bottom pb-4 mb-4">
          <span className="qrn-pill mb-3">Legal & Privacy</span>
          <h1 className="fw-bold mb-2">Privacy Policy</h1>
         {/* <p className="text-secondary small mb-3">
            Effective Date: December 4, 2026 • <strong>QR Nomi</strong>
          </p>*/}
          <p className="text-secondary mb-0">
           At QR Nomi, your privacy is our priority. When you generate or scan QR codes—including links, Wi-Fi credentials, vCards, WhatsApp, ratings, events, PDFs, or images—your data is processed directly in your browser to deliver fast results without unnecessary personal accounts. Temporary file previews stay strictly within your local session and clear automatically when removed or closed. If you link external URLs or use third-party hosting for cross-device media sharing, their respective privacy policies apply. We do not sell your personal information, and any basic analytics collected are used solely to maintain site security, speed, and reliability.
          </p>
        </div>

        <div className="row g-3 mb-5">
          <div className='col-md-4'>
            <div className="qrn-highlight-card">
              <div className="qrn-highlight-label">Browser-First</div>
              <p className="small text-secondary mb-0">
                QR previews and standard codes are generated directly in your browser.
              </p>
            </div>
          </div>
          <div className='col-md-4'>
            <div className="qrn-highlight-card">
              <div className="qrn-highlight-label">No Camera Recording</div>
              <p className="small text-secondary mb-0">
                Live scanner frames stay on your device and are not recorded.
              </p>
            </div>
          </div>
          <div className='col-md-4'>
            <div className="qrn-highlight-card">
              <div className="qrn-highlight-label">Zero Data Selling</div>
              <p className="small text-secondary mb-0">
                Your inputs and QR contents are never sold to third parties.
              </p>
            </div>
          </div>
        </div>

        <div className="mb-5">
             <div className="faq-list">
  {policySections.map((item, index) => {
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
            <span className="faq-question-text">{item.title}</span>
          </button>

          <div className="faq-answer-wrapper">
            <div className="faq-answer-inner">
              <p className="faq-answer-text">{item.paragraphs}</p>
            </div>
          </div>
        </div>
      </ScrollSection>
    );
  })}
</div>
        </div>

   
      </div>
    </main>
  );
};

export default PrivacyPolicy;