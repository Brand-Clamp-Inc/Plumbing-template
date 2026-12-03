// Single place to rebrand the demo for a prospect. Change these values (and the
// <title>/meta tags in index.html), rebuild, and every page picks them up.

export const site = {
  name: "Aquafix",
  tagline: "Professional plumbing services you can trust. Available 24/7 for all your plumbing needs.",
  // Shown to visitors.
  phoneDisplay: "+1 (212) 555-0123",
  // E.164 form used in tel: links. Keep in sync with phoneDisplay.
  phoneTel: "+12125550123",
  email: "info@aquafix.com",
  addressLine1: "123 Main Street",
  addressLine2: "New York, NY 10001",
  contactPerson: "Wade Warren",
  contactPersonTitle: "Chief Repair",
  // Leave a URL empty to hide that icon.
  social: {
    facebook: "",
    twitter: "",
    instagram: "",
    linkedin: "",
  },
  // Sign In / Dashboard links in the header. Off for public demos: the
  // dashboard needs a backend account and is not part of the marketing site.
  showAccountLinks: false,
} as const;

export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${site.addressLine1}, ${site.addressLine2}`,
)}`;

export const telHref = `tel:${site.phoneTel}`;
export const mailtoHref = `mailto:${site.email}`;
