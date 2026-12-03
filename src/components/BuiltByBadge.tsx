import { site } from "@/config/site";
import { ArrowUpRight } from "lucide-react";
import { useLocation } from "react-router-dom";

// Internal app screens are not part of the demo, so the badge stays off them.
const HIDDEN_PREFIXES = ["/dashboard", "/auth"];

const BuiltByBadge = () => {
  const { pathname } = useLocation();
  const { name, url } = site.builtBy;

  if (!url || HIDDEN_PREFIXES.some((prefix) => pathname.startsWith(prefix))) return null;

  return (
    <a
      href={url}
      target="_blank"
      // No noreferrer: lets our site analytics see the demo as the traffic source.
      rel="noopener"
      aria-label={`Website by ${name} (opens in a new tab)`}
      className="fixed bottom-4 right-4 z-40 flex items-center gap-1.5 rounded-full bg-primary px-3 py-2 text-xs font-semibold text-white shadow-lg ring-1 ring-white/20 transition-transform hover:-translate-y-0.5 hover:bg-secondary sm:bottom-6 sm:right-6 sm:px-4 sm:text-sm"
    >
      <span className="text-white/70">Website by</span>
      <span className="text-tertiary">{name}</span>
      <ArrowUpRight className="h-3.5 w-3.5 text-tertiary sm:h-4 sm:w-4" />
    </a>
  );
};

export default BuiltByBadge;
