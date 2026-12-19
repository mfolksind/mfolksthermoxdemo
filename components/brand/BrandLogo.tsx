import { cn } from "@/lib/utils";

interface BrandLogoProps {
  variant?: "light" | "dark";
  className?: string;
}

export function BrandLogo({ className }: BrandLogoProps) {
  return (
    <a
      href="#"
      className={cn("inline-flex items-center focus:outline-none", className)}
      aria-label="MFOLKS Home"
    >
      <img
        src="/media/mfolks-thermox-logo.png"
        alt="MFOLKS Thermox"
        className="h-9 md:h-10 w-auto object-contain"
      />
    </a>
  );
}
