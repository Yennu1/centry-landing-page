interface CentryLogoProps {
  className?: string;
  markOnly?: boolean;
  size?: "sm" | "md" | "lg";
  /** "light" sits on dark surfaces, "brand" sits on light ones */
  tone?: "light" | "brand";
}

const sizes = {
  sm: { mark: 24, text: "text-base" },
  md: { mark: 30, text: "text-lg" },
  lg: { mark: 38, text: "text-xl" },
};

export default function CentryLogo({
  className = "",
  markOnly = false,
  size = "md",
  tone = "light",
}: CentryLogoProps) {
  const { mark, text } = sizes[size];

  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      {/* The mark is a transparent white PNG, so it is used as a mask and tinted */}
      <span
        aria-hidden={!markOnly}
        role={markOnly ? "img" : undefined}
        aria-label={markOnly ? "Centry" : undefined}
        className="block shrink-0"
        style={{
          width: mark,
          height: mark,
          background: tone === "brand" ? "#4F6BED" : "#FFFFFF",
          mask: "url(/images/centry-logo-mark.png) center / contain no-repeat",
          WebkitMask: "url(/images/centry-logo-mark.png) center / contain no-repeat",
        }}
      />
      {!markOnly && (
        <span
          className={`font-montserrat font-700 tracking-tight ${tone === "brand" ? "text-[#121A3E]" : "text-[#EEF0FF]"} ${text}`}
          style={{ fontWeight: 700, letterSpacing: "-0.02em" }}
        >
          Centry
        </span>
      )}
    </div>
  );
}
