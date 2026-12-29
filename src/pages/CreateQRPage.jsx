import React, { useState } from "react";
import QRTypeSelector from "../components/QRTypeSelector";
import QRForm from "../components/QRForm";
import QRPreview from "../components/QRPreview";
import QRCustomizer from "../components/QRCustomizer";
import { qrTypes } from "../data/qrTypes";
import bannerImg from "../assets/images/banner.jpg";
import { createQRContent, validateQR } from "../utils/qrGenerator";
import { defaultQrOptions } from "../utils/qrDefaults";
import Process from "../components/Process";
import FAQSection from "../components/FAQSection";
import FeatureSection from "../components/FeatureSection";
import usePageMeta from "../hooks/usePageMeta";
import { trackQrUsage } from "../utils/trackQrUsage";

const typeMeta = {
  website: {
    title: "Website QR Code Generator | QR Nomi",
    description:
      "Create a free static URL QR code in seconds with custom colors and PNG/SVG export."
  },
  whatsapp: {
    title: "WhatsApp QR Code Generator | QR Nomi",
    description:
      "Generate a WhatsApp QR code with auto-formatted country code and pre-filled message."
  },
  location: {
    title: "Location QR Code Generator | QR Nomi",
    description:
      "Create a location QR code using coordinates or a map link for easy navigation."
  },
  wifi: {
    title: "Wi-Fi QR Code Generator | QR Nomi",
    description:
      "Generate a Wi-Fi QR code so guests can connect without typing passwords."
  },
  vcard: {
    title: "vCard QR Code Generator | QR Nomi",
    description:
      "Create a digital business card QR code with contact details, company, and links."
  }
};

const createInitialFormData = () => ({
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
});

const cloneQrOptions = () =>
  typeof structuredClone === "function"
    ? structuredClone(defaultQrOptions)
    : { ...defaultQrOptions };

function CreateQRPage() {
  const [qrType, setQrType] = useState("website");
  const [formData, setFormData] = useState(createInitialFormData);
  const [qrValue, setQrValue] = useState("");
  const [error, setError] = useState("");
  const [generated, setGenerated] = useState(false);
  const [qrOptions, setQrOptions] = useState(cloneQrOptions);

  const selectedType =
    qrTypes.find((item) => item.id === qrType) || qrTypes[0];

  const activeMeta = typeMeta[qrType] || {
    title: `${selectedType?.label || "QR"} Code Generator | QR Nomi`,
    description:
      selectedType?.description ||
      "Select a QR type, enter your details, and generate a high-quality QR code."
  };

  usePageMeta({
    title: activeMeta.title,
    description: activeMeta.description,
    canonicalPath: "/create",
    ogTitle: activeMeta.title,
    ogDescription: activeMeta.description
  });

  const updateField = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (error) setError("");
  };

  const handleTypeChange = (type) => {
    setQrType(type);
    setError("");
    setGenerated(false);
    setQrValue("");
    trackQrUsage("type_selected", type, { source_route: "/create" });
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
    trackQrUsage("generated", qrType, { source_route: "/create" });
  };

  const handleClear = () => {
    const previousType = qrType;
    setFormData(createInitialFormData());
    setQrValue("");
    setError("");
    setGenerated(false);
    setQrType("website");
    setQrOptions(cloneQrOptions());
    trackQrUsage("cleared", previousType, { source_route: "/create" });
  };

  return (
    <>
      <section
        className="generator-section"
        id="generator"
        style={{ backgroundImage: `url(${bannerImg})` }}
      >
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
