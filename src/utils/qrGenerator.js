import { isValidEmail } from "./validators";

const escapeWifi = (value = "") =>
  String(value).replace(/([\\;,":])/g, "\\$1");

const cleanPhone = (value = "") => value.replace(/[^\d+]/g, "");

/* ---------- Validation helpers ---------- */

const PHONE_MIN_DIGITS = 10; // let changes
const PHONE_MAX_DIGITS = 15; // international standard (E.164)
const ALLOW_PAST_EVENTS = false; // true to change the old date

const isValidUrl = (value) => {
  try {
    const url = new URL(value);
    return ["http:", "https:"].includes(url.protocol);
  } catch {
    return false;
  }
};

// Sirf digits, space, -, ( ) aur shuru mein + allowed. Letters allowed nahi.
const isValidPhone = (value = "") => {
  const raw = String(value).trim();
  if (!/^\+?[\d\s\-()]+$/.test(raw)) return false;
  const digits = raw.replace(/\D/g, "");
  return digits.length >= PHONE_MIN_DIGITS && digits.length <= PHONE_MAX_DIGITS;
};

const normalizeWhatsAppNumber = (value = "") => {
  let cleanNumber = cleanPhone(value || "").replace(/^\+/, "");

  if (cleanNumber.startsWith("0") && !cleanNumber.startsWith("091")) {
    cleanNumber = cleanNumber.slice(1);
  }

  if (cleanNumber.length === 10) {
    cleanNumber = `91${cleanNumber}`;
  }

  return cleanNumber;
};

const PHONE_MSG = `Enter a valid phone number (${PHONE_MIN_DIGITS}-${PHONE_MAX_DIGITS} digits, e.g. +91 98765 43210).`;
const EMAIL_MSG = "Please enter a valid email address, e.g. name@example.com.";

const SOCIAL_DOMAINS = {
  Instagram: ["instagram.com"],
  Facebook: ["facebook.com", "fb.com", "fb.me"],
  YouTube: ["youtube.com", "youtu.be"],
  LinkedIn: ["linkedin.com"],
  X: ["x.com", "twitter.com"],
  TikTok: ["tiktok.com"]
};

const matchesDomain = (url, domains) => {
  try {
    const host = new URL(url).hostname.replace(/^www\./, "").toLowerCase();
    return domains.some((d) => host === d || host.endsWith(`.${d}`));
  } catch {
    return false;
  }
};

/* ---------- QR content ---------- */

export function createQRContent(type, data = {}) {
  switch (type) {
    case "website":
      return (data.website || "").trim();

    case "phone":
      return `tel:${cleanPhone(data.phone || "")}`;

    case "email": {
      const params = new URLSearchParams();

      if ((data.emailSubject || "").trim()) {
        params.set("subject", data.emailSubject.trim());
      }

      if ((data.emailMessage || "").trim()) {
        params.set("body", data.emailMessage.trim());
      }

      const query = params.toString();
      return `mailto:${(data.email || "").trim()}${query ? `?${query}` : ""}`;
    }

    case "text":
      return (data.text || "").trim();

    case "contact":
      return [
        "BEGIN:VCARD",
        "VERSION:3.0",
        `FN:${(data.contactName || "").trim()}`,
        `TEL:${cleanPhone(data.contactPhone || "")}`,
        `EMAIL:${(data.contactEmail || "").trim()}`,
        "END:VCARD"
      ].join("\n");

    case "vcard":
      return [
        "BEGIN:VCARD",
        "VERSION:3.0",
        `N:${(data.lastName || "").trim()};${(data.firstName || "").trim()}`,
        `FN:${`${data.firstName || ""} ${data.lastName || ""}`.trim()}`,
        `ORG:${(data.company || "").trim()}`,
        `TITLE:${(data.jobTitle || "").trim()}`,
        `TEL:${cleanPhone(data.vcardPhone || "")}`,
        `EMAIL:${(data.vcardEmail || "").trim()}`,
        `URL:${(data.websiteUrl || "").trim()}`,
        `ADR:;;${(data.address || "").trim()};;;;`,
        "END:VCARD"
      ].join("\n");

    case "location":
      return `geo:${data.latitude},${data.longitude}?q=${encodeURIComponent(
        (data.locationName || "").trim()
      )}`;

    case "social":
      return (data.socialUrl || "").trim();

    case "sms":
      return `SMSTO:${cleanPhone(data.smsPhone || "")}:${(data.smsMessage || "").trim()}`;

    case "event": {
      const start = `${(data.eventStartDate || "").replaceAll("-", "")}T${(data.eventStartTime || "").replace(":", "")}00`;
      const end = `${(data.eventEndDate || "").replaceAll("-", "")}T${(data.eventEndTime || "").replace(":", "")}00`;

      return [
        "BEGIN:VEVENT",
        `SUMMARY:${(data.eventName || "").trim()}`,
        `DTSTART:${start}`,
        `DTEND:${end}`,
        `LOCATION:${(data.eventLocation || "").trim()}`,
        `DESCRIPTION:${(data.eventDescription || "").trim()}`,
        "END:VEVENT"
      ].join("\n");
    }

    case "wifi":
      return [
        "WIFI:",
        `T:${escapeWifi(data.wifiSecurity)};`,
        `S:${escapeWifi(data.wifiName)};`,
        `P:${escapeWifi(data.wifiPassword)};`,
        `H:${data.wifiHidden ? "true" : "false"};;`
      ].join("");

    case "whatsapp": {
      const number = normalizeWhatsAppNumber(data.whatsappNumber);
      if (!number) return "";

      const message = (data.whatsappMessage || "").trim();
      return `https://wa.me/${number}${
        message ? `?text=${encodeURIComponent(message)}` : ""
      }`;
    }

    case "rating":
      return data.ratingType === "google"
        ? (data.reviewUrl || "").trim()
        : (data.customRatingUrl || "").trim();

    case "pdf":
      return (data.pdfUrl || "").trim();

    case "image":
      return (data.imageUrl || "").trim();

    default:
      return "";
  }
}

/* ---------- Validation ---------- */

export function validateQR(type, data = {}) {
  switch (type) {
    case "website":
      if (!(data.website || "").trim()) return "Please enter a website URL.";
      if (!isValidUrl(data.website.trim())) {
        return "Please enter a valid URL such as https://example.com.";
      }
      break;

    case "phone":
      if (!(data.phone || "").trim()) return "Please enter a phone number.";
      if (!isValidPhone(data.phone)) return PHONE_MSG;
      break;

    case "email":
      if (!(data.email || "").trim()) return "Please enter an email address.";
      if (!isValidEmail(data.email)) return EMAIL_MSG;
      break;

    case "text":
      if (!(data.text || "").trim()) return "Please enter some text.";
      break;

    case "contact":
      if (!(data.contactName || "").trim()) return "Please enter the contact name.";
      if (!(data.contactPhone || "").trim()) {
        return "Please enter the contact phone number.";
      }
      if (!isValidPhone(data.contactPhone)) return PHONE_MSG;
      if ((data.contactEmail || "").trim() && !isValidEmail(data.contactEmail)) {
        return EMAIL_MSG;
      }
      break;

    case "vcard":
      if (!(data.firstName || "").trim() && !(data.lastName || "").trim()) {
        return "Please enter at least a first or last name.";
      }
      if (!(data.vcardPhone || "").trim() && !(data.vcardEmail || "").trim()) {
        return "Please enter a phone number or email.";
      }
      if ((data.vcardPhone || "").trim() && !isValidPhone(data.vcardPhone)) {
        return PHONE_MSG;
      }
      if ((data.vcardEmail || "").trim() && !isValidEmail(data.vcardEmail)) {
        return EMAIL_MSG;
      }
      if ((data.websiteUrl || "").trim() && !isValidUrl(data.websiteUrl.trim())) {
        return "Please enter a valid website URL such as https://example.com.";
      }
      break;

    case "location": {
      if (!data.latitude || !data.longitude) {
        return "Please enter latitude and longitude.";
      }
      const lat = Number(data.latitude);
      const lng = Number(data.longitude);
      if (Number.isNaN(lat) || Number.isNaN(lng)) {
        return "Latitude and longitude must be numbers.";
      }
      if (lat < -90 || lat > 90) {
        return "Latitude must be between -90 and 90.";
      }
      if (lng < -180 || lng > 180) {
        return "Longitude must be between -180 and 180.";
      }
      break;
    }

    case "social": {
      const url = (data.socialUrl || "").trim();
      if (!url) return "Please enter a social profile URL.";
      if (!isValidUrl(url)) {
        return "Please enter a valid social profile URL.";
      }
      const domains = SOCIAL_DOMAINS[data.socialPlatform];
      if (domains && !matchesDomain(url, domains)) {
        return `This link does not belong to ${data.socialPlatform}. Use a ${domains[0]} link.`;
      }
      break;
    }

    case "sms":
      if (!(data.smsPhone || "").trim()) return "Please enter a phone number.";
      if (!isValidPhone(data.smsPhone)) return PHONE_MSG;
      if (!(data.smsMessage || "").trim()) return "Please enter an SMS message.";
      break;

    case "event": {
      if (!(data.eventName || "").trim()) return "Please enter an event name.";
      if (!data.eventStartDate || !data.eventStartTime) {
        return "Please enter the event start date and time.";
      }
      if (!data.eventEndDate || !data.eventEndTime) {
        return "Please enter the event end date and time.";
      }

      const start = new Date(`${data.eventStartDate}T${data.eventStartTime}`);
      const end = new Date(`${data.eventEndDate}T${data.eventEndTime}`);

      if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
        return "Please enter a valid date and time.";
      }
      if (!ALLOW_PAST_EVENTS && start < new Date()) {
        return "Start date and time cannot be in the past.";
      }
      if (end <= start) {
        return "End date and time must be after the start date and time.";
      }
      break;
    }

    case "wifi":
      if (!(data.wifiName || "").trim()) return "Please enter the Wi-Fi network name.";
      if (data.wifiSecurity !== "nopass" && !(data.wifiPassword || "").trim()) {
        return "Please enter the Wi-Fi password.";
      }
      break;

    case "whatsapp": {
      const raw = (data.whatsappNumber || "").trim();
      if (!raw) return "Please enter a WhatsApp number.";
      if (!isValidPhone(raw)) return PHONE_MSG;
      break;
    }

    case "rating":
      if (data.ratingType === "google") {
        if (!(data.reviewUrl || "").trim()) return "Please enter your Google review URL.";
        if (!isValidUrl(data.reviewUrl.trim())) {
          return "Please enter a valid Google review URL.";
        }
      } else {
        if (!(data.ratingQuestion || "").trim()) {
          return "Please enter a rating question.";
        }
        if (!(data.customRatingUrl || "").trim()) {
          return "Enter the public URL of your custom rating page.";
        }
        if (!isValidUrl(data.customRatingUrl.trim())) {
          return "Please enter a valid custom rating page URL.";
        }
      }
      break;

    case "pdf":
      if (!(data.pdfUrl || "").trim()) {
        if (data.pdfFile) {
          return "PDF selected. Enter a public PDF URL so the QR can work on other devices.";
        }
        return "Please upload a PDF or enter a public PDF URL.";
      }
      if (!isValidUrl(data.pdfUrl.trim())) {
        return "Please enter a valid public PDF URL.";
      }
      break;

    case "image":
      if (!(data.imageUrl || "").trim()) {
        if (data.imageFile) {
          return "Image selected. Enter a public image URL so the QR can work on other devices.";
        }
        return "Please upload an image or enter a public image URL.";
      }
      if (!isValidUrl(data.imageUrl.trim())) {
        return "Please enter a valid public image URL.";
      }
      break;

    default:
      return "Unsupported QR type.";
  }

  return "";
}
