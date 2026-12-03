// Single place to rebrand the demo for a prospect. Change these values (and the
// <title>/meta tags in index.html), rebuild, and every page picks them up.

export const site = {
  name: "Aquafix",
  tagline: "Professional plumbing services you can trust. Available 24/7 for all your plumbing needs.",
  // Shown to visitors.
  // Short form for buttons; the extension is shown in footer/contact and dialed via phoneTel.
  phoneDisplay: "+1 (646) 930-9488",
  phoneExtension: "102",
  // Used in tel: links. Keep in sync with phoneDisplay; ",102" dials the extension after connecting.
  phoneTel: "+16469309488,102",
  email: "info@brandclamp.com",
  addressLine1: "New York, NY",
  addressLine2: "United States",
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
  // "Website by" badge fixed to the bottom-right corner. Empty url hides it.
  builtBy: {
    name: "Brand Clamp",
    url: "https://brandclamp.com",
  },
} as const;

export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${site.addressLine1}, ${site.addressLine2}`,
)}`;

export const telHref = `tel:${site.phoneTel}`;
export const phoneFull = site.phoneExtension
  ? `${site.phoneDisplay} ext. ${site.phoneExtension}`
  : site.phoneDisplay;
export const mailtoHref = `mailto:${site.email}`;
