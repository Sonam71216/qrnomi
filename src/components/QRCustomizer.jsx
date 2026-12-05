import React, { useEffect, useState } from "react";
import Qr from '../assets/images/qr-icon02.svg'
import Img from '../assets/images/image-icon02.svg'
import Clr from '../assets/images/color-icon.svg'

import {
  BODY_SHAPES, FRAME_SHAPES, BALL_SHAPES,
  bodyIconPath, framePath, ballPath,
} from "../utils/qrRenderer";

const BODY = ["square", "dots", "rounded", "extra-rounded", "classy", "classy-rounded"];
const EYE = ["square", "rounded", "extra-rounded", "dot", "dots", "classy", "classy-rounded"];

/* ---------- Logo gallery (simple generated icons) ---------- */
const makeLogo = (label, bg) =>
  "data:image/svg+xml;charset=utf-8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
      <rect width="100" height="100" rx="22" fill="${bg}"/>
      <text x="50" y="68" font-size="50" font-weight="bold" font-family="Arial"
        text-anchor="middle" fill="#fff">${label}</text></svg>`
  );

const GALLERY = [
  { name: "Facebook", src: makeLogo("f", "#3b5998") },
  { name: "LinkedIn", src: makeLogo("in", "#0a66c2") },
  { name: "YouTube", src: makeLogo("▶", "#e62117") },
  { name: "Instagram", src: makeLogo("@", "#c13584") },
  { name: "Twitter", src: makeLogo("t", "#1da1f2") },
  { name: "WhatsApp", src: makeLogo("W", "#25d366") },
  { name: "Pinterest", src: makeLogo("P", "#bd081c") },
  { name: "Gmail", src: makeLogo("M", "#ea4335") },
  { name: "Phone", src: makeLogo("☎", "#7b4fa3") },
  { name: "Bitcoin", src: makeLogo("₿", "#f7931a") },
];

/* ---------- Small helpers ---------- */
function ColorField({ value, onChange }) {
  const [text, setText] = useState(value);
  useEffect(() => setText(value), [value]);

  const valid = /^#[0-9a-fA-F]{6}$/.test(value) ? value : "#000000";

  return (
    <div className="color-field">
      <input type="color" value={valid} onChange={(e) => onChange(e.target.value)} />
      <input
        type="text"
        value={text}
        maxLength={7}
        onChange={(e) => {
          const v = e.target.value;
          setText(v);
          if (/^#[0-9a-fA-F]{6}$/.test(v)) onChange(v);
        }}
      />
    </div>
  );
}

function ShapeIcon({ kind, type }) {
  if (kind === "body") {
    return (
      <svg viewBox="-0.25 -0.25 5.5 5.5" width="36" height="36">
        <path d={bodyIconPath(type)} fill="#000" />
      </svg>
    );
  }
  if (kind === "frame") {
    return (
      <svg viewBox="-0.5 -0.5 8 8" width="36" height="36">
        <path d={framePath(type, 0, 0)} fill="#000" fillRule="evenodd" />
      </svg>
    );
  }
  return (
    <svg viewBox="-0.5 -0.5 4 4" width="36" height="36">
      <path d={ballPath(type, -2, -2)} fill="#000" />
    </svg>
  );
}

function ShapeGrid({ label, kind, items, value, onPick }) {
  return (
    <div className="mb-4">
      <h6 className="shape-label">{label}</h6>
      <div className="shape-grid">
        {items.map((t) => (
          <button
            key={t}
            type="button"
            title={t}
            className={"shape-tile" + (value === t ? " active" : "")}
            onClick={() => onPick(t)}
          >
            <ShapeIcon kind={kind} type={t} />
          </button>
        ))}
      </div>
    </div>
  );
}

/* ---------- Main component ---------- */
function QRCustomizer({ options, setOptions }) {
  const [open, setOpen] = useState(null);

  const toggle = (id) => setOpen(open === id ? null : id);
  const update = (key, value) => setOptions((prev) => ({ ...prev, [key]: value }));

  const handleLogo = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const okType = /image\/(png|jpe?g|gif|svg\+xml)/.test(file.type);
    if (!okType) return alert("Only PNG, JPG, GIF or SVG allowed.");
    if (file.size > 2 * 1024 * 1024) return alert("Maximum file size is 2 MB.");

    const reader = new FileReader();
    reader.onload = () => update("logo", reader.result);
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  const sections = [
    {
      id: "colors",
      icon: [Clr],
      title: "SET COLORS",
      body: (
        <>
          <h6 className="shape-label">Foreground Color</h6>
          <div className="d-flex flex-wrap gap-3 mb-3">
            <label className="qr-field">
              <input type="radio" className="form-check-input" checked={options.colorMode === "single"}
                onChange={() => update("colorMode", "single")} /> Single Color
            </label>
            <label className="qr-field">
              <input type="radio" className="form-check-input" checked={options.colorMode === "gradient"}
                onChange={() => update("colorMode", "gradient")} /> Color Gradient
            </label>
            <label className="qr-field">
              <input type="checkbox" className="form-check-input" checked={options.customEye}
                onChange={(e) => update("customEye", e.target.checked)} /> Custom Eye Color
            </label>
          </div>

          <ColorField value={options.fgColor} onChange={(v) => update("fgColor", v)} />

          {options.colorMode === "gradient" && (
            <div className="mt-3">
              <ColorField value={options.gradColor2} onChange={(v) => update("gradColor2", v)} />
              <div className="d-flex gap-3 mt-2">
                <label className="form-check">
                  <input type="radio" className="form-check-input" checked={options.gradType === "linear"}
                    onChange={() => update("gradType", "linear")} /> Linear
                </label>
                <label className="form-check">
                  <input type="radio" className="form-check-input" checked={options.gradType === "radial"}
                    onChange={() => update("gradType", "radial")} /> Radial
                </label>
              </div>
            </div>
          )}

          {options.customEye && (
            <div className="row g-3 mt-1">
              <div className="col-md-6">
                <h6 className="shape-label">Eye Frame Color</h6>
                <ColorField value={options.eyeFrameColor} onChange={(v) => update("eyeFrameColor", v)} />
              </div>
              <div className="col-md-6">
                <h6 className="shape-label">Eye Ball Color</h6>
                <ColorField value={options.eyeBallColor} onChange={(v) => update("eyeBallColor", v)} />
              </div>
            </div>
          )}

          <h6 className="shape-label mt-4">Background Color</h6>
          <ColorField value={options.bgColor} onChange={(v) => update("bgColor", v)} />
        </>
      ),
    },
    {
      id: "logo",
      icon: [Img],
      title: "ADD LOGO IMAGE",
      body: (
        <>
          <div className="d-flex align-items-start gap-3 mb-3">
            <div className="logo-box">
              {options.logo ? <img src={options.logo} alt="logo" /> : <span>NO LOGO</span>}
            </div>
            <div>
              <label className="btn btn-info text-white mb-2">
                Upload Image
                <input type="file" hidden accept=".png,.jpg,.jpeg,.gif,.svg" onChange={handleLogo} />
              </label>
              {options.logo && (
                <div>
                  <button type="button" className="btn btn-md btn-outline-danger removed-btn"
                    onClick={() => update("logo", "")}>Remove logo</button>
                </div>
              )}
            </div>
          </div>

          <label className="form-check mb-3">
            <input type="checkbox" className="form-check-input" checked={options.removeLogoBg}
              onChange={(e) => update("removeLogoBg", e.target.checked)} /> Remove Background Behind Logo
          </label>

          <label className="form-label">Logo size: {options.logoSize}%</label>
          <input type="range" min="15" max="45" className="form-range mb-3" value={options.logoSize}
            onChange={(e) => update("logoSize", Number(e.target.value))} />

          <div className="logo-gallery">
            {GALLERY.map((g) => (
              <button key={g.name} type="button" title={g.name}
                className={"logo-tile" + (options.logo === g.src ? " active" : "")}
                onClick={() => update("logo", g.src)}>
                <img src={g.src} alt={g.name} />
              </button>
            ))}
          </div>

          <div className="logo-note mt-3">
            Upload your own logo as <b>.png, .jpg, .gif</b> or <b>.svg</b> with a <b>maximum size of 2 MB</b>.
            You can also select a logo from the gallery.
          </div>
        </>
      ),
    },
    {
      id: "design",
      icon: [Qr],
      title: "CUSTOMIZE DESIGN",
      body: (
        <>
          <ShapeGrid label="Body Shape" kind="body" items={BODY_SHAPES}
  value={options.bodyShape} onPick={(v) => update("bodyShape", v)} />
<ShapeGrid label="Eye Frame Shape" kind="frame" items={FRAME_SHAPES}
  value={options.eyeFrameShape} onPick={(v) => update("eyeFrameShape", v)} />
<ShapeGrid label="Eye Ball Shape" kind="ball" items={BALL_SHAPES}
  value={options.eyeBallShape} onPick={(v) => update("eyeBallShape", v)} />
        </>
      ),
    },
  ];

  return (
  <div className="accordion customizer mt-3" id="qrCustomizer">
    {sections.map((s) => {
      const isOpen = open === s.id;
      return (
        <div className="accordion-item" key={s.id}>
          <h2 className="accordion-header">
            <button
              type="button"
              className={"accordion-button" + (isOpen ? "" : " collapsed")}
              aria-expanded={isOpen}
              aria-controls={`collapse-${s.id}`}
              onClick={() => toggle(s.id)}
            >
              <span className="customizer-icon"><img src={s.icon}/></span>
              <span className="customizer-title">{s.title}</span>
            </button>
          </h2>

         <div
  id={`collapse-${s.id}`}
  className={"cust-collapse" + (isOpen ? " open" : "")}
>
  <div className="cust-collapse-inner">
    <div className="accordion-body customizer-body">{s.body}</div>
  </div>
</div>
        </div>
      );
    })}
  </div>
);
}

export default QRCustomizer;