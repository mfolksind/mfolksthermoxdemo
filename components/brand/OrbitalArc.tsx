import { cn } from "@/lib/utils";

interface OrbitalArcProps {
  className?: string;
  variant?: "top-right" | "bottom-left" | "center-right";
}

export function OrbitalArc({ className, variant = "top-right" }: OrbitalArcProps) {
  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none select-none absolute", className)}
    >
      {variant === "top-right" && (
        <svg
          viewBox="0 0 420 420"
          fill="none"
          className="w-[320px] h-[320px] md:w-[420px] md:h-[420px]"
        >
          <circle
            cx="420"
            cy="0"
            r="300"
            stroke="#CBD5E1"
            strokeWidth="1"
            strokeOpacity="0.85"
          />
          <circle
            cx="420"
            cy="0"
            r="220"
            stroke="#CBD5E1"
            strokeWidth="1"
            strokeDasharray="4 6"
            strokeOpacity="0.7"
          />
          {/* Accent Green Node on outer arc */}
          <circle cx="208" cy="212" r="9" fill="#189947" fillOpacity="0.2" />
          <circle cx="208" cy="212" r="4.5" fill="#189947" />
        </svg>
      )}

      {variant === "bottom-left" && (
        <svg
          viewBox="0 0 380 380"
          fill="none"
          className="w-[260px] h-[260px] md:w-[380px] md:h-[380px]"
        >
          <circle
            cx="0"
            cy="380"
            r="280"
            stroke="#CBD5E1"
            strokeWidth="1"
            strokeOpacity="0.8"
          />
          <circle cx="198" cy="182" r="9" fill="#189947" fillOpacity="0.2" />
          <circle cx="198" cy="182" r="4.5" fill="#189947" />
        </svg>
      )}

      {variant === "center-right" && (
        <svg
          viewBox="0 0 460 460"
          fill="none"
          className="w-[340px] h-[340px] md:w-[460px] md:h-[460px]"
        >
          <circle
            cx="260"
            cy="230"
            r="200"
            stroke="#CBD5E1"
            strokeWidth="1"
            strokeOpacity="0.75"
          />
          <circle
            cx="260"
            cy="230"
            r="145"
            stroke="#CBD5E1"
            strokeWidth="1"
            strokeDasharray="3 5"
            strokeOpacity="0.65"
          />
          <circle cx="60" cy="230" r="10" fill="#189947" fillOpacity="0.2" />
          <circle cx="60" cy="230" r="5" fill="#189947" />
        </svg>
      )}
    </div>
  );
}
