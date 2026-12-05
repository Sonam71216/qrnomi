# QRNomi

A component-based React + Vite QR Code Generator.

## Features

- Website QR
- Phone QR
- Email QR
- Text QR
- Contact QR
- vCard QR
- Location QR
- Social QR
- SMS QR
- Event QR
- Wi-Fi QR
- WhatsApp QR
- Rating QR
- PDF QR
- Image QR
- PNG 2K download
- PNG 4K download
- SVG download
- Copy QR content
- Responsive UI

## Setup

```bash
npm install
npm run dev
```

Then open the local URL shown by Vite.

## Important: PDF and Image

A local file selected in the browser is not automatically available to another device.

For a QR that works on phones and other devices, the PDF/image must have a public URL, for example:

https://qrnomi.com/file.pdf

For automatic uploads and public URLs, add a backend/cloud storage later.

## Important: Custom Rating

The frontend can generate a QR to a custom rating page URL, but it does not store rating responses.

For a complete rating system, create a public route/backend such as:

https://qrnomi.com/rating
