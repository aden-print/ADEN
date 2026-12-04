import { AdenLogo } from "@/components/brand/AdenLogo";
import { copy } from "@/config/copy";

export function Footer() {
  return (
    <footer className="relative z-10 w-full max-w-xl mx-auto px-4 sm:px-6 pb-8 pt-2">
      <div className="border-t border-ice/15 pt-5 flex flex-col sm:flex-row items-center justify-between gap-3 font-mono text-[11px] tracking-[0.18em] uppercase text-ice/65">
        <div className="flex items-center gap-2.5">
          <AdenLogo size={20} monochrome />
          <span>{copy.footer.copyright}</span>
        </div>

        <div className="inline-flex items-center gap-2 text-emerald-300">
          <span
            aria-hidden="true"
            className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse"
          />
          <span>{copy.footer.status}</span>
        </div>
      </div>
    </footer>
  );
}
