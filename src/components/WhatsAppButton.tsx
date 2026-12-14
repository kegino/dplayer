import { WhatsAppIcon } from "./WhatsAppIcon";
import { whatsappUrl } from "@/lib/whatsapp";
import { rewriteAttendantUrl, useAttendant } from "@/lib/attendant";
import { cn } from "@/lib/utils";

interface Props {
  href?: string;
  keyword?: string;
  label: string;
  variant?: "primary" | "secondary" | "whatsapp" | "ghost";
  size?: "sm" | "md" | "lg";
  className?: string;
  ariaLabel?: string;
}

const base =
  "inline-flex items-center justify-center gap-2.5 font-display font-semibold tracking-tight rounded-md border transition-all duration-200 will-change-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

const variants = {
  primary:
    "bg-[#3B82F6] text-slate-50 border-[#60A5FA]/40 hover:bg-[#2563EB] hover:shadow-glow",
  secondary:
    "bg-[#141B24] text-[#F1F5F9] border-blue-500/30 hover:border-[#60A5FA]/60 hover:bg-[#1A2431]",
  whatsapp:
    "bg-[#22C55E] text-[#052E16] border-[#4ADE80]/40 hover:brightness-110 shadow-[0_12px_32px_-14px_rgba(34,197,94,0.6)]",
  ghost:
    "bg-transparent text-[#F1F5F9] border-slate-700/80 hover:border-blue-500/40 hover:bg-[#141B24]",
};

const sizes = {
  sm: "px-3.5 py-2 text-xs sm:text-sm",
  md: "px-5 py-2.5 text-sm sm:text-base",
  lg: "px-6 py-3.5 text-sm sm:text-base",
};

export function WhatsAppButton({
  href,
  keyword = "Dplayer",
  label,
  variant = "primary",
  size = "md",
  className,
  ariaLabel,
}: Props) {
  const attendant = useAttendant();
  const resolvedHref = rewriteAttendantUrl(href ?? whatsappUrl(keyword), attendant, undefined, keyword);
  return (
    <a
      href={resolvedHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel ?? `${label} via WhatsApp`}
      className={cn(base, variants[variant], sizes[size], className)}
    >
      <WhatsAppIcon className="size-4 sm:size-5 shrink-0" />
      <span>{label}</span>
    </a>
  );
}
