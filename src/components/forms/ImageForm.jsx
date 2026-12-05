import { useEffect, useRef, useState } from "react";
import Img from "../../assets/images/image-icon02.svg";

function ImageForm({ formData, updateField }) {
  const [preview, setPreview] = useState("");
  const fileInputRef = useRef(null);

  useEffect(() => {
    if (!formData.imageFile) {
      setPreview("");
      return;
    }

    const objectUrl = URL.createObjectURL(formData.imageFile);
    setPreview(objectUrl);

    return () => URL.revokeObjectURL(objectUrl);
  }, [formData.imageFile]);

  const resetFileInput = () => {
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleFile = (event) => {
    const file = event.target.files?.[0] || null;

    if (!file || !file.type.startsWith("image/")) {
      updateField("imageFile", null);
      resetFileInput();
      return;
    }

    updateField("imageFile", file);
    // Agar aapke paas upload API/service hai, toh yahan upload karke:
    // updateField("imageUrl", uploadedPublicUrl);
  };

  const handleRemoveFile = () => {
    updateField("imageFile", null);
    resetFileInput();
  };

  return (
    <div className="special-form">
      <div className="special-heading">
        <div className="special-icon">
          <img src={Img} alt="Image QR icon" />
        </div>
        <div>
          <h4>Share an Image</h4>
          <p>Choose an image and use a public URL for cross-device scanning.</p>
        </div>
      </div>

      <label className="upload-box image-upload">
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFile}
        />

        {preview ? (
          <img src={preview} alt="Selected preview" />
        ) : (
          <>
            <span className="upload-icon">↑</span>
            <strong>Choose image</strong>
            <small>PNG, JPG, WEBP and other image formats</small>
          </>
        )}
      </label>

      {formData.imageFile && (
        <div className="selected-file">
          <div>
            <strong>{formData.imageFile.name}</strong>
            <span>
              {(formData.imageFile.size / 1024 / 1024).toFixed(2)} MB
            </span>
          </div>
          <button type="button" onClick={handleRemoveFile}>
            Remove
          </button>
        </div>
      )}

      <div className="or-divider">
        <span>OR</span>
      </div>

      <div className="qr-field">
        <label htmlFor="imageUrl">Public Image URL</label>
        <input
          id="imageUrl"
          type="url"
          placeholder="https://example.com/photo.jpg"
          value={formData.imageUrl || ""}
          onChange={(e) => {
            const nextUrl = e.target.value;
            updateField("imageUrl", nextUrl);
            if (nextUrl.trim()) {
              updateField("imageFile", null);
              resetFileInput();
            }
          }}
        />
        <small className="field-help">
          Use a public HTTPS URL so the image can be opened from another
          device after scanning.
        </small>
      </div>

      <div className="info-box">
        <strong>Important:</strong> A local browser file cannot be encoded as
        a useful cross-device QR destination. Hosting/storage is required.
      </div>
    </div>
  );
}

export default ImageForm;