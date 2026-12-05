import React from "react";
function PDFForm({ formData, updateField }) {
  const handleFile = (event) => {
    const file = event.target.files?.[0] || null;

    if (file && file.type !== "application/pdf") {
      updateField("pdfFile", null);
      return;
    }

    updateField("pdfFile", file);
  };

  const removeFile = () => {
    updateField("pdfFile", null);
  };

  return (
    <div className="special-form">
      <div className="special-heading">
        <div className="special-icon">📄</div>
        <div>
          <h4>Share a PDF</h4>
          <p>Select a PDF for reference and provide its public URL for the QR.</p>
        </div>
      </div>

      <label className="upload-box">
        <input
          type="file"
          accept="application/pdf,.pdf"
          onChange={handleFile}
        />
        <span className="upload-icon">↑</span>
        <strong>Choose PDF file</strong>
        <small>PDF files only</small>
      </label>

      {formData.pdfFile && (
        <div className="selected-file">
          <div>
            <strong>{formData.pdfFile.name}</strong>
            <span>
              {(formData.pdfFile.size / 1024 / 1024).toFixed(2)} MB
            </span>
          </div>
          <button type="button" onClick={removeFile}>
            Remove
          </button>
        </div>
      )}

      <div className="or-divider">
        <span>OR</span>
      </div>

      <div className="qr-field">
        <label htmlFor="pdfUrl">Public PDF URL</label>
        <input
          id="pdfUrl"
          type="url"
          placeholder="https://example.com/document.pdf"
          value={formData.pdfUrl}
          onChange={(e) => {
            updateField("pdfUrl", e.target.value);
            if (e.target.value) updateField("pdfFile", null);
          }}
        />
        <small className="field-help">
          Use a public HTTPS URL. A local file path/blob URL will not work
          when someone scans the QR from another device.
        </small>
      </div>

      <div className="info-box">
        <strong>Important:</strong> The browser can select and preview a local
        PDF, but cross-device QR sharing requires the PDF to be hosted online.
      </div>
    </div>
  );
}

export default PDFForm;
