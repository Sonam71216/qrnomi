import React, { useMemo, useState } from "react";
import { jsPDF } from "jspdf";
import { buildQrSvg } from "../utils/qrRenderer";
import { defaultQrOptions } from "../utils/qrDefaults";

const PREVIEW_SIZE = 300;
const EPS_MAX = 1000;

const saveBlob = (blob, filename) => {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
};

const svgToCanvas = (svg, px, bg) =>
  new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = px;
      canvas.height = px;
      const ctx = canvas.getContext("2d");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, px, px);
      ctx.drawImage(img, 0, 0, px, px);
      resolve(canvas);
    };
    img.onerror = reject;
    img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  });

function QRPreview({ value, generated, type, options = {}, onGenerate, onClear }) {
  const [exportSize, setExportSize] = useState(1000);
  const [busy, setBusy] = useState(false);

  const o = useMemo(() => ({ ...defaultQrOptions, ...options }), [options]);

  const previewSvg = useMemo(
    () => (generated && value ? buildQrSvg(value, o, PREVIEW_SIZE) : ""),
    [generated, value, o]
  );

  const run = async (fn) => {
    if (!value) return;
    setBusy(true);
    try {
      await fn();
    } catch (e) {
      console.error(e);
      alert("Could not create the file. Please try a smaller size.");
    } finally {
      setBusy(false);
    }
  };

  const getCanvas = (px) => svgToCanvas(buildQrSvg(value, o, px), px, o.bgColor);

  const downloadPNG = () =>
    run(async () => {
      const canvas = await getCanvas(exportSize);
      await new Promise((res) =>
        canvas.toBlob((b) => {
          saveBlob(b, `qrstudio-${exportSize}x${exportSize}.png`);
          res();
        }, "image/png")
      );
    });

  const downloadSVG = () =>
    run(async () => {
      const svg = buildQrSvg(value, o, 1000);
      saveBlob(new Blob([svg], { type: "image/svg+xml;charset=utf-8" }), "qrstudio.svg");
    });

  const downloadPDF = () =>
    run(async () => {
      const canvas = await getCanvas(exportSize);
      const pdf = new jsPDF({
        unit: "pt",
        format: [exportSize, exportSize],
        orientation: "portrait",
      });
      pdf.addImage(canvas.toDataURL("image/png"), "PNG", 0, 0, exportSize, exportSize);
      pdf.save(`qrstudio-${exportSize}.pdf`);
    });

  const downloadEPS = () =>
    run(async () => {
      const size = Math.min(exportSize, EPS_MAX);
      const canvas = await getCanvas(size);
      const { data } = canvas.getContext("2d").getImageData(0, 0, size, size);

      const hex = [];
      let line = "";
      for (let i = 0; i < data.length; i += 4) {
        line +=
          data[i].toString(16).padStart(2, "0") +
          data[i + 1].toString(16).padStart(2, "0") +
          data[i + 2].toString(16).padStart(2, "0");
        if (line.length >= 78) {
          hex.push(line);
          line = "";
        }
      }
      if (line) hex.push(line);

      const eps = [
        "%!PS-Adobe-3.0 EPSF-3.0",
        `%%BoundingBox: 0 0 ${size} ${size}`,
        "%%EndComments",
        "gsave",
        `/picstr ${size * 3} string def`,
        `${size} ${size} scale`,
        `${size} ${size} 8 [${size} 0 0 -${size} 0 ${size}]`,
        "{currentfile picstr readhexstring pop} false 3 colorimage",
        hex.join("\n"),
        "grestore",
        "showpage",
        "%%EOF",
      ].join("\n");

      saveBlob(new Blob([eps], { type: "application/postscript" }), `qrstudio-${size}.eps`);
    });

  const copyValue = async () => {
    if (!value) return;
    await navigator.clipboard.writeText(value);
    alert("QR content copied!");
  };

  return (
    <section className="preview-panel card border-0">
      <div className="preview-header d-flex justify-content-between align-items-center">
        <div>
          <span className="panel-kicker">PREVIEW</span>
          <h3>{type || "QR Code"}</h3>
        </div>
        {generated && previewSvg && <span className="status-dot">Ready</span>}
      </div>

      <div className="qr-stage">
        {generated && previewSvg ? (
          <div className="qr-canvas-box" dangerouslySetInnerHTML={{ __html: previewSvg }} />
        ) : generated ? (
          <div className="qr-placeholder">
            <strong>Content is too long for a QR code</strong>
            <p>Please shorten the text and try again.</p>
          </div>
        ) : (
          <div className="qr-placeholder">
            <div className="placeholder-pattern">
              <span>QR</span>
            </div>
            <strong>Your QR code will appear here</strong>
            <p>Enter your details and click Generate QR Code.</p>
          </div>
        )}
      </div>

      <div className="quality-box">
        <input
          type="range"
          min="200"
          max="4000"
          step="100"
          className="quality-range"
          value={exportSize}
          onChange={(e) => setExportSize(Number(e.target.value))}
        />
        <div className="quality-labels">
          <span>Low Quality</span>
          <strong>
            {exportSize} x {exportSize} Px
          </strong>
          <span>High Quality</span>
        </div>

        <div className="generate-actions">
          <button type="button" className="btn-create" onClick={() => onGenerate && onGenerate()}>
            Generate QR Code
          </button>
          <button
            type="button"
            className="btn-clear"
            onClick={() => {
              setExportSize(1000);
              onClear && onClear();
            }}
          >
            Clear
          </button>
        </div>

        <div className="quality-actions">
          <button
            type="button"
            className="btn-download"
            disabled={!generated || !previewSvg || busy}
            onClick={downloadPNG}
          >
            Download PNG
          </button>
        </div>

        <div className="format-actions">
          <button type="button" disabled={!generated || !previewSvg || busy} onClick={downloadSVG}>
            .SVG
          </button>
          <button type="button" disabled={!generated || !previewSvg || busy} onClick={downloadPDF}>
            .PDF
          </button>
          <button type="button" disabled={!generated || !previewSvg || busy} onClick={downloadEPS}>
            .EPS
          </button>
        </div>
        {busy && <small className="text-muted">Preparing file...</small>}
      </div>

      {generated && (
        <div className="preview-value">
          <span>QR Content</span>
          <p>{value}</p>
          <button type="button" className="btn btn-outline-secondary btn-sm" onClick={copyValue}>
            Copy
          </button>
        </div>
      )}
    </section>
  );
}

export default QRPreview;