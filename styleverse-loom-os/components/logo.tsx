import { cn } from "@/lib/utils";

export function LoomMark({ className, light = false }: { className?: string; light?: boolean }) {
  const warp = light ? "#FFFFFF" : "#2D2D2D";
  return (
    <svg viewBox="0 0 32 32" className={cn("h-7 w-7", className)} fill="none" aria-hidden>
      <rect x="1" y="1" width="30" height="30" rx="7" fill={light ? "rgba(255,255,255,0.08)" : "#FDEEE5"} />
      <path d="M8 7v18M13 7v18M18 7v18M23 7v18" stroke={warp} strokeOpacity="0.42" strokeWidth="1.4" strokeLinecap="round" />
      <path
        d="M5 12c4.5 0 4.5 3.4 9 3.4S18.5 12 23 12s4.5 3.4 4.5 3.4"
        stroke="#F26B21"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <path
        d="M5 19.6c4.5 0 4.5 3.4 9 3.4s4.5-3.4 9-3.4 4.5 3.4 4.5 3.4"
        stroke="#F26B21"
        strokeOpacity="0.5"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function LoomWordmark({ light = false, compact = false }: { light?: boolean; compact?: boolean }) {
  return (
    <div className="flex items-center gap-2.5">
      <LoomMark light={light} className={compact ? "h-7 w-7" : "h-8 w-8"} />
      <div className="leading-none">
        <div
          className={cn(
            "font-display font-semibold tracking-tight",
            compact ? "text-[14px]" : "text-[16px]",
            light ? "text-white" : "text-pwc-charcoal"
          )}
        >
          StyleVerse <span className="text-pwc-orange">Loom</span> OS
        </div>
        {!compact && (
          <div className={cn("mt-1 label-xs", light && "text-white/50")}>
            Enterprise Intelligence &amp; Decision OS
          </div>
        )}
      </div>
    </div>
  );
}

export function PwcTag({ light = false }: { light?: boolean }) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-2.5 py-1",
        light ? "border-white/15 bg-white/[0.06]" : "border-black/10 bg-white"
      )}
    >
      <span className={cn("h-1.5 w-1.5 rounded-full bg-pwc-orange")} />
      <span
        className={cn(
          "text-[10px] font-semibold uppercase tracking-[0.16em]",
          light ? "text-white/70" : "text-pwc-slate"
        )}
      >
        Built with PwC
      </span>
    </div>
  );
}
