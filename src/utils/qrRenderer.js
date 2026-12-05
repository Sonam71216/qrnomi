import qrcode from "qrcode-generator";

let lastError = "";
export const getQrError = () => lastError;
/* ---------- path helpers ---------- */
const f = (n) => Math.round(n * 1000) / 1000;

// rounded rect, corners: top-left, top-right, bottom-right, bottom-left
const rr = (x, y, w, h, tl = 0, tr = 0, br = 0, bl = 0) =>
  [
    `M${f(x + tl)} ${f(y)}`,
    `H${f(x + w - tr)}`,
    tr ? `A${f(tr)} ${f(tr)} 0 0 1 ${f(x + w)} ${f(y + tr)}` : "",
    `V${f(y + h - br)}`,
    br ? `A${f(br)} ${f(br)} 0 0 1 ${f(x + w - br)} ${f(y + h)}` : "",
    `H${f(x + bl)}`,
    bl ? `A${f(bl)} ${f(bl)} 0 0 1 ${f(x)} ${f(y + h - bl)}` : "",
    `V${f(y + tl)}`,
    tl ? `A${f(tl)} ${f(tl)} 0 0 1 ${f(x + tl)} ${f(y)}` : "",
    "Z",
  ].join("");

const rrAll = (x, y, w, h, r) => rr(x, y, w, h, r, r, r, r);

const circle = (cx, cy, r) =>
  `M${f(cx - r)} ${f(cy)}a${f(r)} ${f(r)} 0 1 0 ${f(2 * r)} 0a${f(r)} ${f(r)} 0 1 0 ${f(-2 * r)} 0Z`;

const poly = (pts) =>
  "M" + pts.map((p) => `${f(p[0])} ${f(p[1])}`).join("L") + "Z";

const diamond = (cx, cy, r) =>
  poly([[cx, cy - r], [cx + r, cy], [cx, cy + r], [cx - r, cy]]);

const octagon = (x, y, s, c) =>
  poly([
    [x + c, y], [x + s - c, y], [x + s, y + c], [x + s, y + s - c],
    [x + s - c, y + s], [x + c, y + s], [x, y + s - c], [x, y + c],
  ]);

const star = (cx, cy, r) =>
  `M${f(cx)} ${f(cy - r)}Q${f(cx)} ${f(cy)} ${f(cx + r)} ${f(cy)}` +
  `Q${f(cx)} ${f(cy)} ${f(cx)} ${f(cy + r)}` +
  `Q${f(cx)} ${f(cy)} ${f(cx - r)} ${f(cy)}` +
  `Q${f(cx)} ${f(cy)} ${f(cx)} ${f(cy - r)}Z`;

/* ---------- shape lists ---------- */
export const BODY_SHAPES = [
  "square", "tiles", "dots", "small-dots", "diamond", "small-diamond", "rounded",
  "liquid", "h-bars", "v-bars", "leaf", "leaf-2", "plus", "star",
];
export const FRAME_SHAPES = [
  "square", "rounded", "extra-rounded", "circle", "leaf", "leaf-2",
  "corner-bl", "corner-tr", "octagon", "dots", "tiles",
];
export const BALL_SHAPES = [
  "square", "rounded", "extra-rounded", "circle", "leaf", "leaf-2",
  "corner-bl", "corner-tr", "diamond", "octagon", "cross", "dots",
  "h-bars", "v-bars", "star",
];

/* ---------- body ---------- */
export function bodyPath(type, isOn, n, m) {
  let d = "";

  if (type === "h-bars" || type === "v-bars") {
    const vertical = type === "v-bars";
    for (let a = 0; a < n; a++) {
      let b = 0;
      while (b < n) {
        const on = vertical ? isOn(b, a) : isOn(a, b);
        if (!on) { b++; continue; }
        let e = b;
        while (e < n && (vertical ? isOn(e, a) : isOn(a, e))) e++;
        const len = e - b;
        d += vertical
          ? rrAll(a + m + 0.12, b + m, 0.76, len, 0.38)
          : rrAll(b + m, a + m + 0.12, len, 0.76, 0.38);
        b = e;
      }
    }
    return d;
  }

  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      if (!isOn(r, c)) continue;
      const x = c + m, y = r + m, cx = x + 0.5, cy = y + 0.5;

      switch (type) {
        case "tiles":         d += rr(x + 0.08, y + 0.08, 0.84, 0.84); break;
        case "dots":          d += circle(cx, cy, 0.46); break;
        case "small-dots":    d += circle(cx, cy, 0.3); break;
        case "diamond":       d += diamond(cx, cy, 0.55); break;
        case "small-diamond": d += diamond(cx, cy, 0.36); break;
        case "rounded":       d += rrAll(x + 0.04, y + 0.04, 0.92, 0.92, 0.3); break;
        case "liquid": {
          const u = isOn(r - 1, c), dn = isOn(r + 1, c);
          const l = isOn(r, c - 1), rt = isOn(r, c + 1);
          d += rr(x, y, 1, 1,
            !u && !l ? 0.5 : 0, !u && !rt ? 0.5 : 0,
            !dn && !rt ? 0.5 : 0, !dn && !l ? 0.5 : 0);
          break;
        }
        case "leaf":   d += rr(x + 0.03, y + 0.03, 0.94, 0.94, 0.5, 0, 0.5, 0); break;
        case "leaf-2": d += rr(x + 0.03, y + 0.03, 0.94, 0.94, 0, 0.5, 0, 0.5); break;
        case "plus":
          d += rr(cx - 0.45, cy - 0.16, 0.9, 0.32) + rr(cx - 0.16, cy - 0.45, 0.32, 0.9);
          break;
        case "star":   d += star(cx, cy, 0.5); break;
        default:       d += `M${f(x)} ${f(y)}h1v1h-1z`;
      }
    }
  }
  return d;
}

// Chhota preview icon (customizer tiles ke liye)
const ICON_PATTERN = [
  [1, 1, 0, 1, 1],
  [1, 0, 1, 1, 0],
  [0, 1, 1, 0, 1],
  [1, 1, 0, 1, 1],
  [1, 0, 1, 0, 1],
];
export const bodyIconPath = (type) =>
  bodyPath(type, (r, c) => ICON_PATTERN[r]?.[c] === 1, 5, 0);

/* ---------- eye frame (7x7 ring) ---------- */
export function framePath(type, x, y) {
  const both = (o, i) => o + i;
  switch (type) {
    case "rounded":
      return both(rrAll(x, y, 7, 7, 1.5), rrAll(x + 1, y + 1, 5, 5, 0.8));
    case "extra-rounded":
      return both(rrAll(x, y, 7, 7, 2.6), rrAll(x + 1, y + 1, 5, 5, 1.6));
    case "circle":
      return circle(x + 3.5, y + 3.5, 3.5) + circle(x + 3.5, y + 3.5, 2.5);
    case "leaf":
      return both(rr(x, y, 7, 7, 2.6, 0, 2.6, 0), rr(x + 1, y + 1, 5, 5, 1.6, 0, 1.6, 0));
    case "leaf-2":
      return both(rr(x, y, 7, 7, 0, 2.6, 0, 2.6), rr(x + 1, y + 1, 5, 5, 0, 1.6, 0, 1.6));
    case "corner-bl":
      return both(rr(x, y, 7, 7, 2.6, 2.6, 2.6, 0), rr(x + 1, y + 1, 5, 5, 1.6, 1.6, 1.6, 0));
    case "corner-tr":
      return both(rr(x, y, 7, 7, 2.6, 0, 2.6, 2.6), rr(x + 1, y + 1, 5, 5, 1.6, 0, 1.6, 1.6));
    case "octagon":
      return both(octagon(x, y, 7, 1.8), octagon(x + 1, y + 1, 5, 1.1));
    case "dots":
    case "tiles": {
      let d = "";
      for (let i = 0; i < 7; i++)
        for (let j = 0; j < 7; j++) {
          if (i !== 0 && i !== 6 && j !== 0 && j !== 6) continue;
          d += type === "dots"
            ? circle(x + j + 0.5, y + i + 0.5, 0.43)
            : rr(x + j + 0.1, y + i + 0.1, 0.8, 0.8);
        }
      return d;
    }
    default:
      return both(rr(x, y, 7, 7), rr(x + 1, y + 1, 5, 5));
  }
}

/* ---------- eye ball (3x3) ---------- */
export function ballPath(type, x, y) {
  const ex = x + 2, ey = y + 2, cx = ex + 1.5, cy = ey + 1.5;
  switch (type) {
    case "rounded":       return rrAll(ex, ey, 3, 3, 0.7);
    case "extra-rounded": return rrAll(ex, ey, 3, 3, 1.1);
    case "circle":        return circle(cx, cy, 1.5);
    case "leaf":          return rr(ex, ey, 3, 3, 1.1, 0, 1.1, 0);
    case "leaf-2":        return rr(ex, ey, 3, 3, 0, 1.1, 0, 1.1);
    case "corner-bl":     return rr(ex, ey, 3, 3, 1.1, 1.1, 1.1, 0);
    case "corner-tr":     return rr(ex, ey, 3, 3, 1.1, 0, 1.1, 1.1);
    case "diamond":       return diamond(cx, cy, 1.75);
    case "octagon":       return octagon(ex, ey, 3, 0.8);
    case "cross":
      return rr(ex, ey + 0.8, 3, 1.4) + rr(ex + 0.8, ey, 1.4, 3);
    case "dots": {
      let d = "";
      for (let i = 0; i < 3; i++)
        for (let j = 0; j < 3; j++) d += circle(ex + j + 0.5, ey + i + 0.5, 0.43);
      return d;
    }
    case "h-bars": {
      let d = "";
      for (let i = 0; i < 3; i++) d += rrAll(ex, ey + i + 0.08, 3, 0.84, 0.42);
      return d;
    }
    case "v-bars": {
      let d = "";
      for (let i = 0; i < 3; i++) d += rrAll(ex + i + 0.08, ey, 0.84, 3, 0.42);
      return d;
    }
    case "star":          return star(cx, cy, 1.6);
    default:              return rr(ex, ey, 3, 3);
  }
}

/* ---------- full QR as SVG string ---------- */
export function buildQrSvg(text, o, size = 300) {
  lastError = "";
  try {
    // UTF-8 bytes browser ke TextEncoder se (library version par depend nahi)
    qrcode.stringToBytes = (s) => Array.from(new TextEncoder().encode(String(s)));

    const qr = qrcode(0, o.logo ? "H" : "M");
    qr.addData(String(text), "Byte");
    qr.make();

    const n = qr.getModuleCount();
    const m = 2; // quiet zone (modules)
    const total = n + m * 2;
    const mid = total / 2;

    const inFinder = (r, c) =>
      (r < 7 && c < 7) || (r < 7 && c >= n - 7) || (r >= n - 7 && c < 7);

    const logoPx = (total * o.logoSize) / 100;
    const half = o.logo && o.removeLogoBg ? logoPx / 2 + 0.5 : 0;
    const inLogo = (r, c) =>
      half > 0 &&
      Math.abs(c + m + 0.5 - mid) <= half &&
      Math.abs(r + m + 0.5 - mid) <= half;

    const isOn = (r, c) =>
      r >= 0 && c >= 0 && r < n && c < n &&
      qr.isDark(r, c) && !inFinder(r, c) && !inLogo(r, c);

    // colors
    const grad = o.colorMode === "gradient";
    const stops = `<stop offset="0" stop-color="${o.fgColor}"/><stop offset="1" stop-color="${o.gradColor2}"/>`;
    const defs = grad
      ? o.gradType === "radial"
        ? `<radialGradient id="qrg" gradientUnits="userSpaceOnUse" cx="${mid}" cy="${mid}" r="${mid}">${stops}</radialGradient>`
        : `<linearGradient id="qrg" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="${total}" y2="${total}">${stops}</linearGradient>`
      : "";
    const bodyFill = grad ? "url(#qrg)" : o.fgColor;
    const frameFill = o.customEye ? o.eyeFrameColor : bodyFill;
    const ballFill = o.customEye ? o.eyeBallColor : bodyFill;

    // shapes
    const body = bodyPath(o.bodyShape, isOn, n, m);
    let frames = "", balls = "";
    [[0, 0], [n - 7, 0], [0, n - 7]].forEach(([c, r]) => {
      frames += framePath(o.eyeFrameShape, c + m, r + m);
      balls += ballPath(o.eyeBallShape, c + m, r + m);
    });

    const logo = o.logo
      ? `<image href="${o.logo.replace(/"/g, "%22")}" x="${f(mid - logoPx / 2)}" y="${f(mid - logoPx / 2)}" width="${f(logoPx)}" height="${f(logoPx)}" preserveAspectRatio="xMidYMid meet"/>`
      : "";

    return (
      `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${total} ${total}">` +
      `<defs>${defs}</defs>` +
      `<rect width="${total}" height="${total}" fill="${o.bgColor}"/>` +
      `<path d="${body}" fill="${bodyFill}"/>` +
      `<path d="${frames}" fill="${frameFill}" fill-rule="evenodd"/>` +
      `<path d="${balls}" fill="${ballFill}"/>` +
      logo +
      `</svg>`
    );
  } catch (e) {
    lastError = e && e.message ? e.message : String(e);
    console.error("QR build failed:", e);
    return "";
  }
}