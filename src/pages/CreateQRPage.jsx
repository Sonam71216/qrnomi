import React, { useState } from "react";
import QRTypeSelector from "../components/QRTypeSelector";
import QRForm from "../components/QRForm";
import QRPreview from "../components/QRPreview";
import QRCustomizer from "../components/QRCustomizer";
import { qrTypes } from "../data/qrTypes";
import bannerImg from '../assets/images/banner.jpg';
import { createQRContent, validateQR } from "../utils/qrGenerator";
import { defaultQrOptions } from "../utils/qrDefaults";
import Process from "../components/Process";
import FAQSection from "../components/FAQSection";
import FeatureSection from "../components/FeatureSection";
import usePageMeta from '../hooks/usePageMeta';

const initialFormData = {
  website: "",
  phone: "",
  email: "",
  emailSubject: "",
  emailMessage: "",
  text: "",
  contactName: "",
  contactPhone: "",
  contactEmail: "",
  firstName: "",
  lastName: "",
  company: "",
  jobTitle: "",
  vcardPhone: "",
  vcardEmail: "",
  websiteUrl: "",
  address: "",
  locationName: "",
  latitude: "",
  longitude: "",
  socialPlatform: "Instagram",
  socialUrl: "",
  smsPhone: "",
  smsMessage: "",
  eventName: "",
  eventStartDate: "",
  eventStartTime: "",
  eventEndDate: "",
  eventEndTime: "",
  eventLocation: "",
  eventDescription: "",
  wifiName: "",
  wifiPassword: "",
  wifiSecurity: "WPA",
  wifiHidden: false,
  whatsappNumber: "",
  whatsappMessage: "",
  ratingType: "google",
  businessName: "",
  reviewUrl: "",
  ratingQuestion: "How was your experience?",
  allowReview: true,
  thankYouMessage: "Thank you for your feedback!",
  customRatingUrl: "",
  pdfFile: null,
  pdfUrl: "",
  imageFile: null,
  imageUrl: ""
};

function CreateQRPage() {
  const [qrType, setQrType] = useState("website");
  const [formData, setFormData] = useState(initialFormData);
  const [qrValue, setQrValue] = useState("");
  const [error, setError] = useState("");
  const [generated, setGenerated] = useState(false);
  const [qrOptions, setQrOptions] = useState(defaultQrOptions);

  const selectedType = qrTypes.find((item) => item.id === qrType);

  const updateField = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setError("");
  };

  const handleTypeChange = (type) => {
    setQrType(type);
    setError("");
    setGenerated(false);
    setQrValue("");
  };

  const handleGenerate = () => {
    const validationError = validateQR(qrType, formData);
    if (validationError) {
      setError(validationError);
      setGenerated(false);
      return;
    }

    const content = createQRContent(qrType, formData);
    if (!content) {
      setError("Please enter the required information.");
      setGenerated(false);
      return;
    }

    setQrValue(content);
    setGenerated(true);
    setError("");
  };

  const handleClear = () => {
    setFormData(initialFormData);
    setQrValue("");
    setError("");
    setGenerated(false);
    setQrType("website");
    setQrOptions(defaultQrOptions);
  };

  return (
    <>
    <section className="generator-section" id="generator" style={{ backgroundImage: `url(${bannerImg})` }}>
      <div className="container">
        <div className="section-heading text-center">
          <span className="eyebrow">QR GENERATOR</span>
          <h2>Create your QR code</h2>
          <p>
            Select a QR type, enter your information and generate a
            high-quality QR code in seconds.
          </p>
        </div>

        <div className="type-panel mt-4">
          <aside className="qrselector">
            <QRTypeSelector
              types={qrTypes}
              selectedType={qrType}
              onSelect={handleTypeChange}
            />
          </aside>
        </div>

        <div className="row g-3 mt-0 inner-box">
          <div className="col-lg-8 mt-0">
            <section className="form-panel">
              <div className="panel-header">
                <div>
                  <span className="panel-kicker">
                    {selectedType?.img} {selectedType?.label}
                  </span>
                  <h3>{selectedType?.title}</h3>
                  <p>{selectedType?.description}</p>
                </div>
              </div>

              <QRForm
                qrType={qrType}
                formData={formData}
                updateField={updateField}
                error={error}
              />

              <QRCustomizer options={qrOptions} setOptions={setQrOptions} />
            </section>
          </div>

          <div className="col-lg-4 mt-0 bg-clr">
            <QRPreview
              value={qrValue}
              generated={generated}
              type={selectedType?.label}
              options={qrOptions}
              onGenerate={handleGenerate}
              onClear={handleClear}
            />
          </div>
        </div>
      </div>
    </section>
    <Process />
    <FeatureSection />
    <FAQSection />
    </>
  );
}

export default CreateQRPage;