"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { BookOpen, GraduationCap, Lock, ShieldCheck, Users } from "lucide-react";
import { Footnote, PageHeader } from "@/components/shell";
import { Metric, Panel } from "@/components/stat";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs } from "@/components/ui/tabs";
import { ARCHETYPES, ROLES } from "@/data/loom";
import { cn } from "@/lib/utils";

const SOURCES = [
  { name: "Retail Operations", fte: 3080, color: "#F26B21" },
  { name: "Manufacturing & Quality", fte: 990, color: "#8A6D5C" },
  { name: "Marketing & CX", fte: 650, color: "#1F3552" },
  { name: "Corporate Functions", fte: 644, color: "#0F7B6C" },
  { name: "Merchandising & Planning", fte: 390, color: "#D93954" },
  { name: "Design & Creative", fte: 304, color: "#7A8B3F" },
];

const TARGETS = [
  { name: "Customer-facing roles", fte: 2460 },
  { name: "Planning & margin roles", fte: 330 },
  { name: "Manufacturing engineering", fte: 990 },
  { name: "Data, AI pods & assurance", fte: 425 },
  { name: "Business partnering", fte: 399 },
  { name: "Creative & digital product", fte: 304 },
  { name: "Growth & new stores", fte: 714 },
  { name: "Returned to learning", fte: 436 },
];

const H = 380;
const GAP = 6;

function bands(items: { fte: number }[], total: number) {
  let y = 0;
  return items.map((it) => {
    const h = (it.fte / total) * (H - GAP * (items.length - 1));
    const band = { y, h };
    y += h + GAP;
    return band;
  });
}

export default function AcademyPage() {
  const [tab, setTab] = React.useState("flow");
  const totalSrc = SOURCES.reduce((a, s) => a + s.fte, 0);
  const totalTgt = TARGETS.reduce((a, s) => a + s.fte, 0);
  const srcBands = bands(SOURCES, totalSrc);
  const tgtBands = bands(TARGETS, totalTgt);

  // Distribute each source proportionally into targets for a woven look.
  const links: { si: number; ti: number; sy: number; ty: number; h: number; color: string }[] = [];
  const srcCursor = srcBands.map((b) => b.y);
  const tgtCursor = tgtBands.map((b) => b.y);
  SOURCES.forEach((s, si) => {
    TARGETS.forEach((t, ti) => {
      const share = (s.fte / totalSrc) * (t.fte / totalTgt) * totalSrc;
      const h = (share / totalSrc) * (H - GAP * (SOURCES.length - 1));
      if (h < 0.8) return;
      links.push({ si, ti, sy: srcCursor[si], ty: tgtCursor[ti], h, color: s.color });
      srcCursor[si] += h;
      tgtCursor[ti] += h;
    });
  });

  const completed = ROLES.reduce((a, r) => a + (r.fte * r.done) / 100, 0);

  return (
    <div>
      <PageHeader
        eyebrow="Loom Academy · Zero-Layoff workforce transformation"
        title="6,058 FTE-equivalents, 21 named roles, zero layoffs — arithmetically"
        subtitle="Zero-Layoff is not a constraint to work around. Sense-and-respond needs more human judgment cycles: 12 seasonal decisions become 24 in-season decisions. The only source of that capacity is the routine work AI removes."
        right={
          <>
            <Badge variant="success">
              <ShieldCheck className="h-2.5 w-2.5" /> 0 involuntary exits
            </Badge>
            <Badge variant="neutral">
              <Users className="h-2.5 w-2.5" /> 28,000 employees
            </Badge>
          </>
        }
      />

      <div className="mb-4 grid grid-cols-2 gap-3 lg:grid-cols-5">
        <Metric label="Capacity released" value="6,058 FTE-eq" />
        <Metric label="Hours released / yr" value="10.90 mn" />
        <Metric label="Redeployment complete" value={`${Math.round(completed).toLocaleString("en-IN")} FTE`} tone="good" />
        <Metric label="Learning hrs / employee" value="12 → 40" tone="good" />
        <Metric label="Retail attrition" value="42% → 32%" tone="good" />
      </div>

      <Panel
        title="Redeployment flow"
        desc="Capacity released by function, woven into named destination role families. 436 FTE-equivalents go straight back into learning — a closed loop, not a new cost line."
        right={
          <Tabs
            size="sm"
            active={tab}
            onChange={setTab}
            tabs={[
              { id: "flow", label: "Flow" },
              { id: "roles", label: "21 named roles" },
            ]}
          />
        }
      >
        {tab === "flow" ? (
          <div>
            <div className="overflow-x-auto">
              <div className="min-w-[780px]">
                <div className="mb-2 flex justify-between px-1">
                  <span className="label-sm">Capacity released by function</span>
                  <span className="label-sm">Named destination role families</span>
                </div>
                <svg viewBox={`0 0 900 ${H}`} className="h-[380px] w-full">
                  <defs>
                    {SOURCES.map((s, i) => (
                      <linearGradient key={i} id={`lk${i}`} x1="0" x2="1">
                        <stop offset="0%" stopColor={s.color} stopOpacity="0.42" />
                        <stop offset="100%" stopColor={s.color} stopOpacity="0.13" />
                      </linearGradient>
                    ))}
                  </defs>

                  {links.map((l, i) => {
                    const x1 = 232;
                    const x2 = 668;
                    const cy1 = l.sy + l.h / 2;
                    const cy2 = l.ty + l.h / 2;
                    const d = `M${x1},${cy1} C${(x1 + x2) / 2},${cy1} ${(x1 + x2) / 2},${cy2} ${x2},${cy2}`;
                    return (
                      <motion.path
                        key={i}
                        d={d}
                        stroke={`url(#lk${l.si})`}
                        strokeWidth={Math.max(1, l.h)}
                        fill="none"
                        initial={{ pathLength: 0, opacity: 0 }}
                        animate={{ pathLength: 1, opacity: 1 }}
                        transition={{ duration: 1.1, delay: 0.15 + i * 0.008, ease: [0.16, 1, 0.3, 1] }}
                      />
                    );
                  })}

                  {SOURCES.map((s, i) => (
                    <g key={s.name}>
                      <motion.rect
                        x={220}
                        y={srcBands[i].y}
                        width={12}
                        height={srcBands[i].h}
                        rx={3}
                        fill={s.color}
                        initial={{ scaleY: 0 }}
                        animate={{ scaleY: 1 }}
                        style={{ transformOrigin: `0px ${srcBands[i].y}px` }}
                        transition={{ duration: 0.6, delay: i * 0.07 }}
                      />
                      <text
                        x={210}
                        y={srcBands[i].y + srcBands[i].h / 2 - 4}
                        textAnchor="end"
                        className="fill-pwc-charcoal text-[11px] font-semibold"
                      >
                        {s.name}
                      </text>
                      <text
                        x={210}
                        y={srcBands[i].y + srcBands[i].h / 2 + 9}
                        textAnchor="end"
                        className="fill-pwc-slate/60 text-[10px]"
                      >
                        {s.fte.toLocaleString("en-IN")} FTE-eq
                      </text>
                    </g>
                  ))}

                  {TARGETS.map((t, i) => (
                    <g key={t.name}>
                      <motion.rect
                        x={668}
                        y={tgtBands[i].y}
                        width={12}
                        height={tgtBands[i].h}
                        rx={3}
                        fill="#2D2D2D"
                        fillOpacity={0.75}
                        initial={{ scaleY: 0 }}
                        animate={{ scaleY: 1 }}
                        style={{ transformOrigin: `0px ${tgtBands[i].y}px` }}
                        transition={{ duration: 0.6, delay: 0.4 + i * 0.06 }}
                      />
                      <text
                        x={690}
                        y={tgtBands[i].y + tgtBands[i].h / 2 - 3}
                        className="fill-pwc-charcoal text-[11px] font-semibold"
                      >
                        {t.name}
                      </text>
                      <text
                        x={690}
                        y={tgtBands[i].y + tgtBands[i].h / 2 + 10}
                        className="fill-pwc-slate/60 text-[10px]"
                      >
                        {t.fte.toLocaleString("en-IN")} FTE-eq
                      </text>
                    </g>
                  ))}
                </svg>
              </div>
            </div>

            <div className="mt-4 grid gap-3 lg:grid-cols-3">
              {[
                {
                  n: "1,850",
                  t: "become Customer Advisors in the store they already work in",
                  s: "Role enrichment, not transfer — the shortest bridge in the plan.",
                },
                {
                  n: "250",
                  t: "Local Market Intel Scouts capture what POS cannot see",
                  s: "The customer who wanted an oversized linen shirt in L in Gurgaon and left without buying.",
                },
                {
                  n: "99",
                  t: "Corporate FTE absorb FY25's 15% growth with no new hires",
                  s: "Worth +₹49 Cr on the margin bridge. We label it rather than bury it.",
                },
              ].map((c, i) => (
                <motion.div
                  key={c.t}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 + i * 0.1 }}
                  className="rounded-lg border border-black/[0.07] bg-pwc-light/60 p-4"
                >
                  <div className="font-display text-[24px] font-semibold tabular text-pwc-orange">{c.n}</div>
                  <div className="mt-1 text-[12.5px] font-semibold leading-snug">{c.t}</div>
                  <p className="mt-1 text-[11px] leading-relaxed text-pwc-slate/70">{c.s}</p>
                </motion.div>
              ))}
            </div>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-black/[0.06] text-[10px] uppercase tracking-[0.1em] text-pwc-slate/60">
                  <th className="py-2.5 pr-3 font-semibold">From</th>
                  <th className="py-2.5 pr-3 font-semibold">Named destination role</th>
                  <th className="py-2.5 pr-3 text-right font-semibold">FTE</th>
                  <th className="py-2.5 pr-3 font-semibold">Skills gap</th>
                  <th className="py-2.5 pr-3 font-semibold">Track</th>
                  <th className="py-2.5 pr-3 font-semibold">Window</th>
                  <th className="w-[150px] py-2.5 font-semibold">Completion</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/[0.05]">
                {ROLES.map((r, i) => (
                  <tr key={r.role + r.from} className="transition-colors hover:bg-pwc-light/60">
                    <td className="py-2.5 pr-3">
                      <Badge variant="neutral">{r.from}</Badge>
                    </td>
                    <td className="py-2.5 pr-3 text-[12.5px] font-semibold">{r.role}</td>
                    <td className="py-2.5 pr-3 text-right text-[12.5px] tabular">
                      {r.fte.toLocaleString("en-IN")}
                    </td>
                    <td className="py-2.5 pr-3 text-[11.5px] text-pwc-slate/75">{r.gap}</td>
                    <td className="py-2.5 pr-3 font-mono text-[11px] text-pwc-slate">{r.track}</td>
                    <td className="py-2.5 pr-3 text-[11.5px] text-pwc-slate/70">{r.window}</td>
                    <td className="py-2.5">
                      <div className="flex items-center gap-2">
                        <Progress
                          value={r.done}
                          delay={i * 0.02}
                          barClassName={r.done === 100 ? "bg-pwc-teal" : r.done === 0 ? "bg-black/20" : "bg-pwc-orange"}
                        />
                        <span className="w-8 shrink-0 text-right text-[10.5px] tabular text-pwc-slate/70">
                          {r.done}%
                        </span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Panel>

      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        <Panel
          className="lg:col-span-2"
          title="Learning journeys by archetype"
          desc="Weighted average 39.8 ≈ 40 hours a year. The 12 → 40 hour increment is 784,000 hours = 436 FTE, drawn from the capacity automation released."
          pad={false}
        >
          <div className="divide-y divide-black/[0.06]">
            {ARCHETYPES.map((a, i) => (
              <motion.div
                key={a.name}
                initial={{ opacity: 0, x: 8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.07 }}
                className="flex items-center gap-4 px-5 py-3.5 transition-colors hover:bg-pwc-light/50"
              >
                <span
                  className="grid h-8 w-8 shrink-0 place-items-center rounded-lg"
                  style={{ background: `${a.color}18`, color: a.color }}
                >
                  <BookOpen className="h-4 w-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="text-[12.5px] font-semibold">{a.name}</span>
                    <span className="text-[11px] text-pwc-slate/65">{a.cert}</span>
                  </div>
                  <div className="mt-1.5 flex items-center gap-2">
                    <Progress
                      value={(a.hrs / 80) * 100}
                      delay={i * 0.06}
                      barClassName=""
                    />
                    <span className="w-[92px] shrink-0 text-right text-[10.5px] tabular text-pwc-slate/70">
                      {a.hrs} hrs · {a.pop.toLocaleString("en-IN")}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </Panel>

        <Panel title="Named-Destination Rule" desc="Enforced as a deployment gate, not reported as a metric.">
          <div className="rounded-lg border border-pwc-orange/25 bg-pwc-orangeSoft/60 p-4">
            <Lock className="h-4 w-4 text-pwc-orange" />
            <p className="mt-2 text-[12px] leading-relaxed text-pwc-charcoal">
              No automation goes live in a function until <strong>every FTE-equivalent it releases</strong> has
              a named destination role, a funded bridge programme and a start date.
            </p>
            <p className="mt-2 text-[11px] leading-relaxed text-pwc-slate/75">
              Loom Academy holds the register. The Bridge Council signs the release. No model reaches
              production without it.
            </p>
          </div>

          <div className="mt-4 space-y-3">
            {[
              { k: "Wave 1 · Retail", v: 100 },
              { k: "Wave 1 · Marketing & CX", v: 100 },
              { k: "Wave 1 · Merchandising", v: 97 },
              { k: "Wave 2 · Design", v: 15 },
              { k: "Wave 3 · Manufacturing", v: 0 },
            ].map((g, i) => (
              <div key={g.k}>
                <div className="mb-1 flex items-center justify-between text-[11.5px]">
                  <span className="text-pwc-slate">{g.k}</span>
                  <span
                    className={cn(
                      "font-semibold tabular",
                      g.v === 100 ? "text-pwc-teal" : "text-pwc-slate"
                    )}
                  >
                    {g.v}%
                  </span>
                </div>
                <Progress
                  value={g.v}
                  delay={i * 0.08}
                  barClassName={g.v === 100 ? "bg-pwc-teal" : "bg-pwc-orange"}
                />
              </div>
            ))}
          </div>

          <div className="mt-4 flex items-start gap-2 rounded-lg border border-black/[0.07] bg-pwc-light/60 p-3">
            <GraduationCap className="mt-0.5 h-3.5 w-3.5 shrink-0 text-pwc-slate" />
            <p className="text-[11px] leading-relaxed text-pwc-slate">
              Institutional knowledge is preserved through five mechanisms: an expert-in-the-loop override
              log, a Master Craft Archive of 200 artisans, a Store Playbook Engine, 400 reverse-mentoring
              pairs and retained critical-skill holders.
            </p>
          </div>
        </Panel>
      </div>

      <Footnote>
        Derived Exhibit 1 (Body 2); Exhibit 3 tenure and attrition; full role list at A-07. Attrition taken
        at 34.1% headcount-weighted (9,546 exits) with the discrepancy against the stated 31% disclosed
        (A12). Demonstration mockup — completion percentages are simulated.
      </Footnote>
    </div>
  );
}
