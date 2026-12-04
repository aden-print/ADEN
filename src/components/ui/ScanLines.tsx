import { cn } from "@/lib/utils";

interface ScanLinesProps {
  className?: string;
  withNoise?: boolean;
}

export function ScanLines({ className, withNoise = true }: ScanLinesProps) {
  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none fixed inset-0 z-40", className)}
    >
      <div className="absolute inset-0 scanlines-overlay opacity-45" />
      {withNoise && <div className="absolute inset-0 noise-overlay opacity-50" />}
    </div>
  );
}
