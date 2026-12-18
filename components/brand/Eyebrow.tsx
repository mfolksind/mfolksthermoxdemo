import { cn } from "@/lib/utils";

interface EyebrowProps {
  label: string;
  className?: string;
}

export function Eyebrow({ label, className }: EyebrowProps) {
  return (
    <div className={cn("flex items-center gap-3 mb-4", className)}>
      <span className="h-[2px] w-8 bg-[#189947] rounded-full shrink-0" />
      <span className="text-xs font-semibold tracking-[0.2em] uppercase text-[#4D5B6E]">
        {label}
      </span>
    </div>
  );
}
