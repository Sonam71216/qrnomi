import { useEffect, useRef, useState } from "react";
import Img from "../../assets/images/image-icon02.svg";
import { supabase } from "../../lib/supabaseClient";

const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB

function ImageForm({ formData, updateField }) {
  const [preview, setPreview] = useState("");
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

  const handleFile = async (event) => {
    const file = event.target.files?.[0] || null;
    setUploadError("");

    if (!file) {
      return;
    }

    if (!file.type.startsWith("image/")) {
      updateField("imageFile", null);
      resetFileInput();
      setUploadError("Please select a valid image file (PNG, JPG, WEBP).");
      return;
    }

    if (file.size > MAX_FILE_SIZE_BYTES) {
      updateField("imageFile", null);
      resetFileInput();
      setUploadError("Image size should be less than 5 MB.");
      return;
    }

    updateField("imageFile", file);
    updateField("imageUrl", "");
    setUploading(true);

    try {
      const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
      const filePath = `uploads/${Date.now()}-${safeName}`;

      const { error: uploadErr } = await supabase.storage
        .from("qr-images")
        .upload(filePath, file, {
          contentType: file.type,
          upsert: false,
        });

      if (uploadErr) {
        throw uploadErr;
      }

      const { data: urlData } = supabase.storage
        .from("qr-images")
        .getPublicUrl(filePath);

      if (!urlData?.publicUrl) {
        throw new Error("Missing public URL from Supabase storage.");
      }

      if (!isMountedRef.current) return;
      updateField("imageUrl", urlData.publicUrl);
    } catch (err) {
      console.error("Image upload failed:", err);
      if (!isMountedRef.current) return;
      setUploadError("An error occurred while uploading the image. Please try again.");
    } finally {
      if (isMountedRef.current) {
        setUploading(false);
      }
    }
  };

  const handleRemoveFile = () => {
    updateField("imageFile", null);
    updateField("imageUrl", "");
    setUploadError("");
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
          disabled={uploading}
          onChange={handleFile}
        />

        {preview ? (
          <img src={preview} alt="Selected preview" />
        ) : (
          <>
            <span className="upload-icon">↑</span>
            <strong>{uploading ? "Uploading..." : "Choose image"}</strong>
            <small>PNG, JPG, WEBP and other image formats (Max 5 MB)</small>
          </>
        )}
      </label>

      {uploading && (
        <p className="field-help">Uploading image to cloud...</p>
      )}

      {uploadError && (
        <p className="field-help" style={{ color: "#e9190c" }}>
          {uploadError}
        </p>
      )}

      {formData.imageFile && (
        <div className="selected-file">
          <div>
            <strong>{formData.imageFile.name}</strong>
            <span>
              {(formData.imageFile.size / 1024 / 1024).toFixed(2)} MB
            </span>
          </div>
          <button
            type="button"
            disabled={uploading}
            onClick={handleRemoveFile}
          >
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
            setUploadError("");
            updateField("imageUrl", nextUrl);
            if (nextUrl.trim()) {
              updateField("imageFile", null);
              resetFileInput();
            }
          }}
        />
        <small className="field-help">
          Once uploaded, the public URL will be filled in automatically, or you can paste a direct link.
        </small>
      </div>

      <div className="info-box">
        <strong>Important:</strong> Uploaded images are hosted publicly so anyone
        who scans the QR code can view the image.
      </div>
    </div>
  );
}

export default ImageForm;