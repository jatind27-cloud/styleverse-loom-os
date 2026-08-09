"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, CircleCheck, Layers, ShieldCheck, Sparkles, TrendingUp, Users } from "lucide-react";
import { Counter } from "@/components/counter";
import { LoomMark, PwcTag } from "@/components/logo";
import { Button } from "@/components/ui/button";
import { HEADLINE, RED_LINES } from "@/data/loom";

const KPIS = [
  { label: "FY25 revenue", value: 6440, prefix: "₹", suffix: " Cr", sub: "+15.0% · exactly on mandate", icon: TrendingUp },
  { label: "EBITDA margin", value: 12.9, suffix: "%", decimals: 1, sub: "from 9.5% · +343 bps", icon: Layers },
  { label: "Routine work automated", value: 39.4, suffix: "%", decimals: 1, sub: "under the 40% ceiling", icon: Sparkles },
  { label: "Employees redeployed", value: 6058, sub: "into 21 named roles · 0 layoffs", icon: Users },
  { label: "Cash break-even", value: 15, prefix: "Month ", sub: "₹200 Cr in, ₹301 Cr/yr out", icon: ShieldCheck },
];

const fade = (d: number) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay: d, ease: [0.16, 1, 0.3, 1] as const },
});

export default function Landing() {
  return (
    <main className="relative min-h-screen overflow-hidden loom-gradient">
      <div className="pointer-events-none absolute inset-0 grid-paper opacity-[0.55]" />
      <div className="pointer-events-none absolute -left-40 top-10 h-[520px] w-[520px] rounded-full bg-pwc-orange/10 blur-[140px]" />
      <div className="pointer-events-none absolute -right-32 top-64 h-[460px] w-[460px] rounded-full bg-[#1F3552]/40 blur-[150px]" />

      {/* Top bar */}
      <motion.header
        {...fade(0)}
        className="relative z-10 mx-auto flex max-w-[1240px] items-center justify-between px-6 py-6"
      >
        <div className="flex items-center gap-3">
          <LoomMark light className="h-9 w-9" />
          <div className="leading-tight">
            <div className="font-display text-[17px] font-semibold tracking-tight text-white">
              StyleVerse <span className="text-pwc-orange">Loom</span> OS
            </div>
            <div className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white/40">
              Enterprise Intelligence &amp; Decision OS
            </div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <PwcTag light />
          <span className="hidden text-[11px] font-medium text-white/35 md:block">
            Challenge 8th Edition · StyleVerse Global
          </span>
        </div>
      </motion.header>

      {/* Hero */}
      <section className="relative z-10 mx-auto max-w-[1240px] px-6 pb-10 pt-10 lg:pt-16">
        <motion.div {...fade(0.08)} className="max-w-3xl">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-pwc-orange/25 bg-pwc-orange/10 px-3 py-1.5">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-pwc-orange" />
            <span className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-pwc-orange">
              Live programme · Month 15 of 36
            </span>
          </div>

          <h1 className="font-display text-[38px] font-semibold leading-[1.08] tracking-tight text-white sm:text-[52px] lg:text-[60px]">
            A sense-and-respond
            <br />
            operating model for a
            <br />
            <span className="text-pwc-orange">zero-layoff</span> AI transformation.
          </h1>

          <p className="mt-6 max-w-2xl text-[15px] leading-relaxed text-white/60">
            StyleVerse has a commitment problem, not a prediction problem. Loom weaves 28,000 people
            and 8,000 SKUs onto one intelligence and decision layer — so the business can commit late,
            small and often, and still be operationally survivable.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link href="/os/dashboard">
              <Button size="lg" className="group h-12 px-7 text-[14px]">
                Enter Operating System
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
            <Link href="/os/financial">
              <Button
                size="lg"
                variant="outline"
                className="h-12 border-white/15 bg-white/[0.04] px-6 text-white hover:border-pwc-orange/50 hover:bg-white/[0.08] hover:text-white"
              >
                View the financial case
              </Button>
            </Link>
          </div>
        </motion.div>

        {/* KPI strip */}
        <motion.div
          {...fade(0.2)}
          className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.06] lg:grid-cols-5"
        >
          {KPIS.map((k, i) => {
            const Icon = k.icon;
            return (
              <div
                key={k.label}
                className="group relative bg-[#1c1c1c]/80 p-5 backdrop-blur transition-colors hover:bg-[#232323]"
              >
                <div className="flex items-center gap-2">
                  <Icon className="h-3.5 w-3.5 text-pwc-orange/80" />
                  <span className="text-[10px] font-semibold uppercase tracking-[0.13em] text-white/40">
                    {k.label}
                  </span>
                </div>
                <div className="mt-3 font-display text-[30px] font-semibold tracking-tight tabular text-white">
                  <Counter
                    to={k.value}
                    prefix={k.prefix}
                    suffix={k.suffix}
                    decimals={k.decimals ?? 0}
                    delay={0.35 + i * 0.09}
                  />
                </div>
                <div className="mt-1.5 text-[11px] leading-snug text-white/35">{k.sub}</div>
                <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-pwc-orange/50 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
              </div>
            );
          })}
        </motion.div>

        {/* Red lines */}
        <motion.div {...fade(0.34)} className="mt-10">
          <div className="mb-4 flex items-center gap-2.5">
            <CircleCheck className="h-3.5 w-3.5 text-pwc-orange" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white/45">
              Six red lines, satisfied by design
            </span>
          </div>
          <div className="grid gap-px overflow-hidden rounded-xl border border-white/[0.07] bg-white/[0.05] sm:grid-cols-2 lg:grid-cols-3">
            {RED_LINES.map((r) => (
              <div key={r.id} className="bg-[#1c1c1c]/70 p-4">
                <div className="flex items-baseline gap-2">
                  <span className="font-mono text-[10px] font-semibold text-pwc-orange">{r.id}</span>
                  <span className="font-display text-[13px] font-semibold text-white/90">{r.name}</span>
                </div>
                <p className="mt-1.5 text-[11.5px] leading-relaxed text-white/40">{r.design}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          {...fade(0.44)}
          className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/[0.07] pt-6 text-[11px] text-white/30"
        >
          <span>Build → Operate → Transfer over 36 months</span>
          <span className="text-white/15">·</span>
          <span>₹{HEADLINE.investment} Cr FY25 investment</span>
          <span className="text-white/15">·</span>
          <span>Cumulative cash break-even Month {HEADLINE.breakEvenMonth}</span>
          <span className="text-white/15">·</span>
          <span className="text-white/25">
            Demonstration mockup · static data · no backend
          </span>
        </motion.div>
      </section>
    </main>
  );
}
