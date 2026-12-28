import { track } from '@vercel/analytics';

function sanitizeMeta(meta = {}) {
  const clean = {};

  if (!meta || typeof meta !== 'object') {
    return clean;
  }

  for (const [key, value] of Object.entries(meta)) {
    if (
      value === null ||
      typeof value === 'string' ||
      typeof value === 'number' ||
      typeof value === 'boolean'
    ) {
      clean[key] = value;
    }
  }

  return clean;
}

export function trackQrUsage(action, qrType, meta = {}) {
  const cleanAction = String(action || 'unknown')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9_]/g, '_');

  const safeType = String(qrType || 'unknown');
  const safeMeta = sanitizeMeta(meta);
  const eventName = `qr_${cleanAction}`;

  const vercelPayload = {
    ...safeMeta,
    type: safeType, // keep canonical type at the end so meta cannot overwrite it
  };

  try {
    track(eventName, vercelPayload);
  } catch {
    // Ignore analytics errors so QR flows never fail
  }

  if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
    const gaPayload = {
      ...safeMeta,
      qr_type: safeType,
    };

    try {
      window.gtag('event', eventName, gaPayload);
    } catch {
      // Ignore GA4 errors so QR flows never fail
    }
  }
}
