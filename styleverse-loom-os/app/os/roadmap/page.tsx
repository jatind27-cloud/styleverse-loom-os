"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, CircleDot, Cpu, Flag, Lock, Route, Target, Users } from "lucide-react";
import { Footnote, PageHeader } from "@/components/shell";
import { Panel } from "@/components/stat";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { ROADMAP } from "@/data/loom";
import { cn } from "@/lib/utils";

const SPANS = [
  { id: "foundation", start: 0, end: 3 },
  { id: "w1pilot", start: 3, end: 9 },
  { id: "w1scale", start: 9, end: 12 },
  { id: "w2", start: 12, end: 18 },
  { id: "w2scale", start: 18, end: 24 },
  { id: "transfer", start: 24, end: 36 },
];

const NOW = 15;

export default function RoadmapPage() {
  const [active, setActive] = React.useState("w1scale");
  const phase = ROADMAP.find((p) => p.id === active)!;

  return (
    <div>
      <PageHeader
        eyebrow="Transformation roadmap · M0 to M36"
        title="Six phases, each gated on the last"
        subtitle="No wave starts until the previous wave's redeployment completion reaches 100%. Zero-Layoff is enforced as a gate on the programme, not reported as a metric about it."
        right={
          <>
            <Badge variant="default">
              <Route className="h-2.5 w-2.5" /> Month {NOW} of 36
            </Badge>
            <Badge variant="success">On plan</Badge>
          </>
        }
      />

      {/* Timeline */}
      <Panel
        title="Programme timeline"
        desc="Build → Operate → Transfer. Select a phase to inspect its milestones, technology, workforce and KPI gate."
      >
        <div className="overflow-x-auto pb-2">
          <div className="min-w-[860px]">
            {/* month ruler */}
            <div className="relative mb-2 h-5">
              {[0, 3, 6, 9, 12, 15, 18, 24, 30, 36].map((m) => (
                <span
                  key={m}
                  className="absolute -translate-x-1/2 text-[10px] font-medium tabular text-pwc-slate/50"
                  style={{ left: `${(m / 36) * 100}%` }}
                >
                  M{m}
                </span>
              ))}
            </div>

            {/* bars */}
            <div className="relative h-[112px]">
              {/* now marker */}
              <div
                className="absolute -top-1 bottom-0 z-20 w-px bg-pwc-charcoal"
                style={{ left: `${(NOW / 36) * 100}%` }}
              >
                <span className="absolute -left-[3px] -top-1.5 h-1.5 w-1.5 rounded-full bg-pwc-charcoal" />
                <span className="absolute -top-[22px] left-1.5 whitespace-nowrap rounded bg-pwc-charcoal px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-white">
                  Today · M{NOW}
                </span>
              </div>

              {SPANS.map((s, i) => {
                const p = ROADMAP.find((r) => r.id === s.id)!;
                const isActive = active === s.id;
                const row = i % 2;
                return (
                  <motion.button
                    key={s.id}
                    onClick={() => setActive(s.id)}
                    initial={{ opacity: 0, scaleX: 0.6 }}
                    animate={{ opacity: 1, scaleX: 1 }}
                    transition={{ duration: 0.6, delay: i * 0.09, ease: [0.16, 1, 0.3, 1] }}
                    style={{
                      left: `${(s.start / 36) * 100}%`,
                      width: `calc(${((s.end - s.start) / 36) * 100}% - 6px)`,
                      top: row * 56,
                      transformOrigin: "left",
                    }}
                    className={cn(
                      "absolute h-[48px] overflow-hidden rounded-lg border px-3 py-2 text-left transition-all",
                      isActive
                        ? "border-pwc-orange bg-pwc-orangeSoft shadow-lift"
                        : p.progress === 100
                          ? "border-pwc-teal/25 bg-pwc-teal/[0.08] hover:border-pwc-teal/45"
                          : p.progress > 0
                            ? "border-pwc-orange/30 bg-white hover:border-pwc-orange/60"
                            : "border-black/[0.08] bg-white hover:border-black/20"
                    )}
                  >
                    <div className="flex items-center gap-1.5">
                      {p.progress === 100 ? (
                        <CheckCircle2 className="h-3 w-3 shrink-0 text-pwc-teal" />
                      ) : p.progress > 0 ? (
                        <CircleDot className="h-3 w-3 shrink-0 text-pwc-orange" />
                      ) : (
                        <Lock className="h-3 w-3 shrink-0 text-pwc-slate/40" />
                      )}
                      <span className="truncate text-[11.5px] font-semibold">{p.phase}</span>
                    </div>
                    <div className="mt-0.5 truncate text-[10px] text-pwc-slate/65">
                      {p.window} · {p.wave}
                    </div>
                    <div className="mt-1 h-1 w-full overflow-hidden rounded-full bg-black/[0.07]">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${p.progress}%` }}
                        transition={{ duration: 0.9, delay: 0.3 + i * 0.09 }}
                        className={cn(
                          "h-full rounded-full",
                          p.progress === 100 ? "bg-pwc-teal" : "bg-pwc-orange"
                        )}
                      />
                    </div>
                  </motion.button>
                );
              })}
            </div>

            {/* BOT bands */}
            <div className="relative mt-3 h-7">
              {[
                { l: "M0–12 · BUILD — PwC builds and runs, StyleVerse embedded in every pod", s: 0, e: 12 },
                { l: "M12–24 · OPERATE — joint operation, StyleVerse leads shadow every pod", s: 12, e: 24 },
                { l: "M24–36 · TRANSFER — StyleVerse owns the CoE, PwC assurance only", s: 24, e: 36 },
              ].map((b, i) => (
                <div
                  key={b.l}
                  className="absolute grid h-7 place-items-center overflow-hidden rounded-md border border-black/[0.07] bg-pwc-light"
                  style={{ left: `${(b.s / 36) * 100}%`, width: `calc(${((b.e - b.s) / 36) * 100}% - 6px)` }}
                >
                  <span className="truncate px-2 text-[10px] font-semibold uppercase tracking-[0.08em] text-pwc-slate/70">
                    {b.l}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Panel>

      {/* Phase detail */}
      <AnimatePresence mode="wait">
        <motion.div
          key={phase.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.3 }}
          className="mt-4 grid gap-4 lg:grid-cols-4"
        >
          <div className="rounded-xl border border-pwc-orange/25 bg-gradient-to-br from-pwc-orangeSoft/70 to-white p-5 shadow-card">
            <div className="label-xs text-pwc-orangeDark">{phase.window}</div>
            <h3 className="mt-1 font-display text-[20px] font-semibold leading-tight tracking-tight">
              {phase.phase}
            </h3>
            <div className="mt-1 text-[12px] text-pwc-slate/75">{phase.wave}</div>
            <div className="mt-4">
              <div className="mb-1 flex justify-between text-[11px]">
                <span className="text-pwc-slate">Phase progress</span>
                <span className="font-semibold tabular">{phase.progress}%</span>
              </div>
              <Progress
                value={phase.progress}
                barClassName={phase.progress === 100 ? "bg-pwc-teal" : "bg-pwc-orange"}
              />
            </div>
            <div className="mt-4 rounded-lg border border-black/[0.07] bg-white p-3">
              <div className="flex items-center gap-1.5">
                <Target className="h-3 w-3 text-pwc-orange" />
                <span className="label-xs text-pwc-orangeDark">Gate KPI</span>
              </div>
              <div className="mt-1 text-[12.5px] font-semibold leading-snug">{phase.kpi}</div>
            </div>
          </div>

          <div className="lg:col-span-2">
            <Panel title="Milestones" desc={`${phase.phase} · ${phase.window}`} pad={false}>
              <div className="divide-y divide-black/[0.06]">
                {phase.milestones.map((m, i) => (
                  <motion.div
                    key={m}
                    initial={{ opacity: 0, x: 8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.07 }}
                    className="flex items-start gap-2.5 px-5 py-3"
                  >
                    <Flag
                      className={cn(
                        "mt-0.5 h-3.5 w-3.5 shrink-0",
                        phase.progress === 100 ? "text-pwc-teal" : "text-pwc-orange"
                      )}
                    />
                    <span className="text-[12.5px] leading-snug">{m}</span>
                  </motion.div>
                ))}
              </div>
            </Panel>
          </div>

          <div className="space-y-4">
            <div className="rounded-xl border border-black/[0.07] bg-white p-4 shadow-card">
              <div className="flex items-center gap-1.5">
                <Cpu className="h-3.5 w-3.5 text-pwc-orange" />
                <span className="label-xs">Technology</span>
              </div>
              <p className="mt-1.5 text-[11.5px] leading-relaxed text-pwc-slate">{phase.technology}</p>
            </div>
            <div className="rounded-xl border border-black/[0.07] bg-white p-4 shadow-card">
              <div className="flex items-center gap-1.5">
                <Users className="h-3.5 w-3.5 text-pwc-orange" />
                <span className="label-xs">Workforce</span>
              </div>
              <p className="mt-1.5 text-[11.5px] leading-relaxed text-pwc-slate">{phase.workforce}</p>
            </div>
            <div className="rounded-xl border border-black/[0.07] bg-pwc-charcoal p-4 text-white shadow-card">
              <div className="label-xs text-white/45">Wave gate</div>
              <p className="mt-1.5 text-[11.5px] leading-relaxed text-white/75">
                The Bridge Council releases the next phase only when redeployment completion is 100% and
                the adoption threshold is met.
              </p>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      <Footnote>
        Full implementation 36 months; value inflection Month 9; cumulative cash break-even Month 15.
        Governance charter, membership, quorum and wave-gate criteria at A-08. Demonstration mockup —
        progress values are simulated to a Month 15 view.
      </Footnote>
    </div>
  );
}
