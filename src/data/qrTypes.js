import websiteIcon from "../assets/images/website-icon.svg";
import phoneIcon from "../assets/images/phone-icon.svg";
import emailIcon from "../assets/images/email-icon.svg";
import textIcon from "../assets/images/text-icon.svg";
import contactIcon from "../assets/images/contact-icon.svg";
import vcardIcon from "../assets/images/vcard-icon.svg";
import locationIcon from "../assets/images/location-icon.svg";
import socialIcon from "../assets/images/social-icon.svg";
import smsIcon from "../assets/images/sms-icon.svg";
import eventIcon from "../assets/images/event-icon.svg";
import wifiIcon from "../assets/images/wifi-icon.svg";
import whatsappIcon from "../assets/images/whatapp-icon.svg"; // folder mein naam whatsapp-icon.svg ho toh wahi rakhein
import ratingIcon from "../assets/images/rating-icon.svg";
import pdfIcon from "../assets/images/pdf-icon.svg";
import imageIcon from "../assets/images/image-icon.svg";

export const qrTypes = [
  {
    id: "website",
    label: "Website",
    icon: websiteIcon,
    title: "Website QR Code",
    description: "Create a QR code that opens a website or landing page."
  },
  {
    id: "phone",
    label: "Phone",
    icon: phoneIcon,
    title: "Phone QR Code",
    description: "Let people scan and call a phone number."
  },
  {
    id: "email",
    label: "Email",
    icon: emailIcon,
    title: "Email QR Code",
    description: "Open an email with an optional subject and message."
  },
  {
    id: "text",
    label: "Text",
    icon: textIcon,
    title: "Text QR Code",
    description: "Turn any text or note into a scannable QR code."
  },
  {
    id: "contact",
    label: "Contact",
    icon: contactIcon,
    title: "Contact QR Code",
    description: "Share basic contact details quickly."
  },
  {
    id: "vcard",
    label: "vCard",
    icon: vcardIcon,
    title: "vCard QR Code",
    description: "Create a digital contact card that can be saved."
  },
  {
    id: "location",
    label: "Location",
    icon: locationIcon,
    title: "Location QR Code",
    description: "Share a map location using latitude and longitude."
  },
  {
    id: "social",
    label: "Social",
    icon: socialIcon,
    title: "Social Media QR Code",
    description: "Send visitors directly to a social media profile."
  },
  {
    id: "sms",
    label: "SMS",
    icon: smsIcon,
    title: "SMS QR Code",
    description: "Open the phone's SMS app with a pre-filled message."
  },
  {
    id: "event",
    label: "Event",
    icon: eventIcon,
    title: "Event QR Code",
    description: "Share event information in a calendar-friendly format."
  },
  {
    id: "wifi",
    label: "Wi-Fi",
    icon: wifiIcon,
    title: "Wi-Fi QR Code",
    description: "Let guests connect to Wi-Fi without typing the password."
  },
  {
    id: "whatsapp",
    label: "WhatsApp",
    icon: whatsappIcon,
    title: "WhatsApp QR Code",
    description: "Open a WhatsApp chat with an optional message."
  },
  {
    id: "rating",
    label: "Rating",
    icon: ratingIcon,
    title: "Rating QR Code",
    description: "Create a QR link for Google reviews or your custom rating page.",
    className: "qr-type-disabled"
  },
  {
    id: "pdf",
    label: "PDF",
    icon: pdfIcon,
    title: "PDF QR Code",
    description: "Share a publicly accessible PDF through a QR code.",
    className: "qr-type-disabled"
  },
  {
    id: "image",
    label: "Image",
    icon: imageIcon,
    title: "Image QR Code",
    description: "Share a publicly accessible image through a QR code.",
    className: "qr-type-disabled"
  }
];