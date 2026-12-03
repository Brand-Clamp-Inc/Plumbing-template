import { Facebook, Linkedin, Twitter } from "lucide-react";

// Instagram has no web share URL, so only networks with share endpoints are listed.
export const getShareLinks = (url: string) => {
  const u = encodeURIComponent(url);
  return [
    { icon: Facebook, label: "Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${u}` },
    { icon: Twitter, label: "X", href: `https://twitter.com/intent/tweet?url=${u}` },
    { icon: Linkedin, label: "LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${u}` },
  ];
};
