"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  Activity,
  BadgeCheck,
  Bell,
  Boxes,
  Command,
  GaugeCircle,
  GraduationCap,
  IndianRupee,
  LayoutDashboard,
  Radar,
  Route,
  Ruler,
  Search,
  ShieldCheck,
  Store,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { LoomWordmark } from "@/components/logo";
import { Badge } from "@/components/ui/badge";

export const NAV = [
  { href: "/os/dashboard", label: "Executive Dashboard", icon: LayoutDashboard, group: "Command" },
  { href: "/os/signal", label: "Loom Signal", icon: Radar, group: "Sense" },
  { href: "/os/flow", label: "Loom Flow", icon: Boxes, group: "Sense" },
  { href: "/os/floor", label: "Loom Floor", icon: Store, group: "Respond" },
  { href: "/os/fit", label: "Loom Fit", icon: Ruler, group: "Respond" },
  { href: "/os/academy", label: "Loom Academy", icon: GraduationCap, group: "People" },
  { href: "/os/guard", label: "Loom Guard", icon: ShieldCheck, group: "People" },
  { href: "/os/roadmap", label: "Transformation Roadmap", icon: Route, group: "Programme" },
  { href: "/os/governance", label: "Governance Center", icon: BadgeCheck, group: "Programme" },
  { href: "/os/financial", label: "Financial Impact", icon: IndianRupee, group: "Programme" },
];

const GROUPS = ["Command", "Sense", "Respond", "People", "Programme"];

export function Sidebar() {
  const pathname = usePathname();
  return (
    <aside className="fixed inset-y-0 left-0 z-40 hidden w-[248px] flex-col border-r border-white/[0.06] bg-[#1a1a1a] lg:flex">
      <div className="flex h-16 items-center border-b border-white/[0.06] px-5">
        <LoomWordmark light compact />
      </div>

      <nav className="scrollbar-thin flex-1 overflow-y-auto px-3 py-4">
        {GROUPS.map((g) => (
          <div key={g} className="mb-5">
            <div className="px-3 pb-2 text-[9.5px] font-semibold uppercase tracking-[0.18em] text-white/30">
              {g}
            </div>
            <div className="space-y-0.5">
              {NAV.filter((n) => n.group === g).map((item) => {
                const active = pathname === item.href;
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "group relative flex items-center gap-2.5 rounded-md px-3 py-[7px] text-[12.5px] font-medium transition-colors",
                      active ? "text-white" : "text-white/55 hover:bg-white/[0.05] hover:text-white/90"
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-0 rounded-md bg-pwc-orange/[0.16] ring-1 ring-inset ring-pwc-orange/30"
                        transition={{ type: "spring", stiffness: 400, damping: 34 }}
                      />
                    )}
                    <Icon
                      className={cn(
                        "relative z-10 h-[15px] w-[15px] shrink-0",
                        active ? "text-pwc-orange" : "text-white/40 group-hover:text-white/70"
                      )}
                    />
                    <span className="relative z-10 truncate">{item.label}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      <div className="border-t border-white/[0.06] p-4">
        <div className="rounded-lg border border-white/[0.07] bg-white/[0.03] p-3">
          <div className="flex items-center justify-between">
            <span className="text-[9.5px] font-semibold uppercase tracking-[0.16em] text-white/40">
              Programme phase
            </span>
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-pwc-orange" />
          </div>
          <div className="mt-1.5 font-display text-[13px] font-semibold text-white">
            Wave 1 · Scale
          </div>
          <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-white/10">
            <div className="h-full w-[41%] rounded-full bg-pwc-orange" />
          </div>
          <div className="mt-1.5 flex justify-between text-[10px] text-white/35">
            <span>Month 15 of 36</span>
            <span className="text-pwc-orange/80">On plan</span>
          </div>
        </div>
      </div>
    </aside>
  );
}

export function Topbar() {
  const pathname = usePathname();
  const current = NAV.find((n) => n.href === pathname);
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-black/[0.07] bg-white/85 px-5 backdrop-blur-xl lg:px-8">
      <div className="flex items-center gap-3">
        <div className="lg:hidden">
          <LoomWordmark compact />
        </div>
        <div className="hidden items-center gap-2 lg:flex">
          <span className="label-xs">StyleVerse Global</span>
          <span className="text-black/15">/</span>
          <span className="font-display text-[13px] font-semibold text-pwc-charcoal">
            {current?.label ?? "Operating System"}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-2.5">
        <div className="hidden items-center gap-2 rounded-md border border-black/[0.08] bg-pwc-light px-2.5 py-1.5 md:flex">
          <Search className="h-3.5 w-3.5 text-pwc-slate/50" />
          <span className="text-[12px] text-pwc-slate/50">Ask Loom…</span>
          <kbd className="ml-6 rounded border border-black/10 bg-white px-1.5 py-0.5 text-[10px] font-semibold text-pwc-slate/60">
            <Command className="mb-0.5 inline h-2.5 w-2.5" />K
          </kbd>
        </div>
        <Badge variant="success" className="hidden sm:inline-flex">
          <Activity className="h-2.5 w-2.5" /> 41 models live
        </Badge>
        <button className="relative rounded-md border border-black/[0.08] bg-white p-2 transition-colors hover:bg-pwc-light">
          <Bell className="h-4 w-4 text-pwc-slate" />
          <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-pwc-orange" />
        </button>
        <div className="flex items-center gap-2.5 rounded-md border border-black/[0.08] bg-white py-1 pl-1 pr-3">
          <div className="grid h-7 w-7 place-items-center rounded bg-pwc-charcoal text-[11px] font-semibold text-white">
            AR
          </div>
          <div className="hidden leading-tight sm:block">
            <div className="text-[12px] font-semibold">A. Raghavan</div>
            <div className="text-[10px] text-pwc-slate/60">CEO · StyleVerse</div>
          </div>
        </div>
      </div>
    </header>
  );
}

export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={pathname}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -6 }}
        transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}

export function PageHeader({
  eyebrow,
  title,
  subtitle,
  right,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  right?: React.ReactNode;
}) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div className="max-w-3xl">
        <div className="mb-1.5 flex items-center gap-2">
          <GaugeCircle className="h-3.5 w-3.5 text-pwc-orange" />
          <span className="label-xs text-pwc-orange">{eyebrow}</span>
        </div>
        <h1 className="font-display text-[26px] font-semibold leading-tight tracking-tight text-pwc-charcoal">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-1.5 text-[13px] leading-relaxed text-pwc-slate/85">{subtitle}</p>
        )}
      </div>
      {right && <div className="flex items-center gap-2">{right}</div>}
    </div>
  );
}

export function Footnote({ children }: { children: React.ReactNode }) {
  return (
    <p className="mt-6 border-t border-black/[0.07] pt-3 text-[10.5px] leading-relaxed text-pwc-slate/55">
      {children}
    </p>
  );
}
