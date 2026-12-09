import { useEffect, useRef, useState } from "react";
import { supabase } from "../../lib/supabaseClient";

const MAX_PDF_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB

function PDFForm({ formData, updateField }) {
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const fileInputRef = useRef(null);
  const isMountedRef = useRef(true);

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
    };
  }, []);

  const resetFileInput = () => {
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleFile = async (event) => {
    const file = event.target.files?.[0] || null;
    setUploadError("");

    if (!file) {
      return;
    }

    const isPdf =
      file.type === "application/pdf" ||
      file.name.toLowerCase().endsWith(".pdf");

    if (!isPdf) {
      updateField("pdfFile", null);
      resetFileInput();
      setUploadError("Please select a valid PDF file.");
      return;
    }

    if (file.size > MAX_PDF_SIZE_BYTES) {
      updateField("pdfFile", null);
      resetFileInput();
      setUploadError("PDF size should be less than 10 MB.");
      return;
    }

    updateField("pdfFile", file);
    updateField("pdfUrl", "");
    setUploading(true);

    try {
      const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
      const fileName = `${Date.now()}-${safeName}`;
      const filePath = `uploads/${fileName}`;

      const { error: uploadErr } = await supabase.storage
        .from("qr-pdfs")
        .upload(filePath, file, {
          contentType: "application/pdf",
          upsert: false,
        });

      if (uploadErr) {
        throw uploadErr;
      }

      if (!isMountedRef.current) return;

      const brandedUrl = `https://qrnomi.com/pdf/${encodeURIComponent(fileName)}`;
      updateField("pdfUrl", brandedUrl);
    } catch (err) {
      console.error("PDF upload failed:", err);
      if (!isMountedRef.current) return;
      updateField("pdfFile", null);
      resetFileInput();
      setUploadError("An error occurred while uploading the PDF. Please try again.");
    } finally {
      if (isMountedRef.current) {
        setUploading(false);
      }
    }
  };

  const removeFile = () => {
    updateField("pdfFile", null);
    updateField("pdfUrl", "");
    setUploadError("");
    resetFileInput();
  };

  return (
    <div className="special-form">
      <div className="special-heading">
        <div className="special-icon">📄</div>
        <div>
          <h4>Share a PDF</h4>
          <p>Upload a PDF or provide a public URL for cross-device QR scanning.</p>
        </div>
      </div>

      <label className="upload-box">
        <input
          ref={fileInputRef}
          type="file"
          accept="application/pdf,.pdf"
          disabled={uploading}
          onChange={handleFile}
        />
        <span className="upload-icon">↑</span>
        <strong>{uploading ? "Uploading PDF..." : "Choose PDF file"}</strong>
        <small>PDF files only (Max 10 MB)</small>
      </label>

      {uploading && (
        <p className="field-help">Uploading PDF to cloud...</p>
      )}

      {uploadError && (
        <p className="field-help" style={{ color: "#e9190c" }}>
          {uploadError}
        </p>
      )}

   {formData.pdfFile && (
        <div className="selected-file">
          <div>
            <strong>{formData.pdfFile.name}</strong>
            <span>
              {(formData.pdfFile.size / 1024 / 1024).toFixed(2)} MB
            </span>
          </div>
          <button type="button" disabled={uploading} onClick={removeFile}>
            Remove
          </button>
        </div>
      )}

      {formData.pdfUrl && (
        <small className="field-help">
          Generated Link: <strong>{formData.pdfUrl}</strong>
        </small>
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
          value={formData.pdfUrl || ""}
          onChange={(e) => {
            const nextUrl = e.target.value;
            setUploadError("");
            updateField("pdfUrl", nextUrl);
            if (nextUrl.trim()) {
              updateField("pdfFile", null);
              resetFileInput();
            }
          }}
        />
        <small className="field-help">
          Once uploaded, the branded URL will fill in automatically, or you can paste a direct public link.
        </small>
      </div>

      <div className="info-box">
        <strong>Important:</strong> Uploaded PDFs are hosted publicly so anyone
        who scans the QR code can view or download the file.
      </div>
    </div>
  );
}

export default PDFForm;