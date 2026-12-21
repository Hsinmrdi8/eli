interface WaxSealProps {
  size?: "sm" | "md" | "lg";
  variant?: "monogram" | "heart";
  className?: string;
}

const SIZE_MAP = {
  sm: "w-11 h-11",
  md: "w-16 h-16",
  lg: "w-20 h-20",
};

export function WaxSeal({
  size = "md",
  variant = "monogram",
  className = "",
}: WaxSealProps) {
  return (
    <div
      className={`relative inline-flex items-center justify-center select-none ${SIZE_MAP[size]} ${className}`}
    >
      {/* Organic irregular crimson wax SVG */}
      <svg
        aria-hidden="true"
        viewBox="0 0 100 100"
        className="w-full h-full drop-shadow-[0_8px_14px_rgba(40,4,8,0.55)]"
      >
        <defs>
          <radialGradient id="wax-base" cx="35%" cy="30%" r="72%">
            <stop offset="0%" stopColor="#D63B47" />
            <stop offset="38%" stopColor="#9E1420" />
            <stop offset="82%" stopColor="#6D0A14" />
            <stop offset="100%" stopColor="#4A060C" />
          </radialGradient>
          <radialGradient id="wax-inner" cx="65%" cy="70%" r="65%">
            <stop offset="0%" stopColor="#B82330" />
            <stop offset="70%" stopColor="#7C0C17" />
            <stop offset="100%" stopColor="#4A060C" />
          </radialGradient>
        </defs>

        {/* Irregular organic wax perimeter */}
        <path
          d="M50,4 C62,3 73,8 82,15 C91,23 96,35 95,48 C96,61 91,74 82,83 C73,92 61,95 49,96 C37,96 24,91 16,82 C7,73 4,61 5,48 C4,36 9,23 18,14 C27,6 38,5 50,4 Z"
          fill="url(#wax-base)"
        />

        {/* Specular wax rim highlight */}
        <path
          d="M20,24 C28,13 42,9 56,10"
          fill="none"
          stroke="#F28A92"
          strokeOpacity="0.45"
          strokeWidth="2.5"
          strokeLinecap="round"
        />

        {/* Recessed inner stamp well */}
        <circle
          cx="50"
          cy="50"
          r="31"
          fill="url(#wax-inner)"
          stroke="#4A060C"
          strokeOpacity="0.65"
          strokeWidth="1.5"
        />
        <circle
          cx="50"
          cy="50"
          r="29"
          fill="none"
          stroke="#D63B47"
          strokeOpacity="0.32"
          strokeWidth="1"
        />
      </svg>

      {/* Embossed center */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        {variant === "heart" ? (
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="w-5 h-5 fill-[#F7C9C6]/85 drop-shadow-[0_1px_1px_rgba(45,4,8,0.8)]"
          >
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        ) : (
          <span
            dir="ltr"
            className={`font-[family-name:var(--font-cormorant)] tracking-[0.14em] font-semibold text-[#F7D7D4]/90 drop-shadow-[0_1px_1px_rgba(45,4,8,0.85)] ${
              size === "sm"
                ? "text-[11px]"
                : size === "lg"
                ? "text-lg"
                : "text-sm"
            }`}
          >
            h·e
          </span>
        )}
      </div>
    </div>
  );
}
