"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Building2, CircleCheck, Network, ShieldAlert, Users2 } from "lucide-react";
import { Footnote, PageHeader } from "@/components/shell";
import { Metric, Panel } from "@/components/stat";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs } from "@/components/ui/tabs";
import { KPI_BUCKETS, RACI, RED_LINES, RISKS } from "@/data/loom";
import { cn } from "@/lib/utils";

const RACI_COLS = [
  { k: "ceo", l: "CEO" },
  { k: "coo", l: "COO" },
  { k: "cio", l: "CIO / CDO" },
  { k: "chro", l: "CHRO" },
  { k: "cmo", l: "CMO" },
  { k: "cmerch", l: "CMerch" },
] as const;

const raciTone: Record<string, string> = {
  A: "bg-pwc-orange text-white",
  R: "bg-pwc-orangeSoft text-pwc-orangeDark",
  C: "bg-pwc-light text-pwc-slate",
  I: "bg-white text-pwc-slate/45 border border-black/[0.07]",
};

const PODS = ["Design", "Merch.", "Retail", "Mktg & CX", "Corporate", "Mfg (W3)"];

export default function GovernancePage() {
  const [tab, setTab] = React.useState("model");

  return (
    <div>
      <PageHeader
        eyebrow="Governance Center · Operating model & decision rights"
        title="Hybrid governance, with a stated sunset at Month 36"
        subtitle="The evidence pulls in both directions, which is precisely why the answer is hybrid rather than a preference. Naming the transfer date is what makes the recommendation credible rather than self-serving."
        right={
          <>
            <Badge variant="default">
              <Network className="h-2.5 w-2.5" /> Hybrid CoE
            </Badge>
            <Badge variant="neutral">Transfer M36</Badge>
          </>
        }
      />

      <div className="mb-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Metric label="Central · Bridge Council" value="85 FTE" />
        <Metric label="Embedded · six pods" value="108 FTE · ~90 redeployed" />
        <Metric label="Federated · AI Translators" value="340 · ~30% of role" />
        <Metric label="Sunset" value="Month 36 · client-owned" tone="good" />
      </div>

      <Panel
        title="The three-tier model"
        desc="Central owns the input layer and the architecture of ten decisions. It does not own the decisions."
        right={
          <Tabs
            size="sm"
            active={tab}
            onChange={setTab}
            tabs={[
              { id: "model", label: "Structure" },
              { id: "raci", label: "RACI" },
            ]}
          />
        }
      >
        {tab === "model" ? (
          <div className="space-y-4">
            {/* Central */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-xl border border-pwc-orange/25 bg-gradient-to-r from-pwc-orangeSoft/70 to-white p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="grid h-8 w-8 place-items-center rounded-lg bg-pwc-orange text-white">
                    <Building2 className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="label-xs text-pwc-orangeDark">Central</div>
                    <div className="font-display text-[15px] font-semibold">
                      Loom Bridge Council · 85 FTE
                    </div>
                  </div>
                </div>
                <Badge variant="dark">Chaired by the CEO · meets monthly</Badge>
              </div>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {[
                  "Decision architecture",
                  "Model risk",
                  "Data standards",
                  "Autonomy envelope",
                  "Platform & assurance",
                  "Curriculum",
                ].map((c) => (
                  <span
                    key={c}
                    className="rounded-md border border-black/[0.07] bg-white px-2.5 py-1 text-[11px] font-medium text-pwc-slate"
                  >
                    {c}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Embedded */}
            <div>
              <div className="mb-2 flex items-center gap-2">
                <span className="label-sm">Embedded · six function pods · 108 total, ~90 redeployed</span>
                <span className="h-px flex-1 bg-black/[0.07]" />
              </div>
              <div className="grid gap-2 sm:grid-cols-3 lg:grid-cols-6">
                {PODS.map((p, i) => (
                  <motion.div
                    key={p}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.06 }}
                    className={cn(
                      "rounded-lg border border-black/[0.07] bg-white p-3 text-center",
                      p.includes("W3") && "opacity-60"
                    )}
                  >
                    <Users2 className="mx-auto h-4 w-4 text-pwc-orange" />
                    <div className="mt-1.5 text-[12px] font-semibold">{p}</div>
                    <div className="mt-0.5 text-[10px] text-pwc-slate/60">~18 FTE pod</div>
                    <div className="mt-2 rounded bg-pwc-teal/10 py-1 text-[10px] font-semibold text-pwc-teal">
                      Owns P&amp;L
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Federated */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="rounded-xl border border-black/[0.07] bg-pwc-light/60 p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="label-xs">Federated</div>
                  <div className="font-display text-[15px] font-semibold">340 AI Translators</div>
                  <p className="mt-1 max-w-2xl text-[11.5px] leading-relaxed text-pwc-slate/75">
                    About 30% of role, drawn entirely from existing employees. One per ~80 employees in
                    Wave 1 functions. They translate business need into model behaviour — and back.
                  </p>
                </div>
                <div className="flex gap-0.5">
                  {Array.from({ length: 34 }).map((_, i) => (
                    <motion.span
                      key={i}
                      initial={{ opacity: 0, scaleY: 0 }}
                      animate={{ opacity: 1, scaleY: 1 }}
                      transition={{ delay: 0.35 + i * 0.012 }}
                      className="h-8 w-1 rounded-full bg-pwc-orange/45"
                    />
                  ))}
                </div>
              </div>
            </motion.div>

            <div className="rounded-lg border border-black/[0.07] bg-white p-4">
              <div className="label-xs text-pwc-orangeDark">Why not a pure CoE</div>
              <p className="mt-1.5 text-[12px] leading-relaxed text-pwc-slate">
                A body owning the trend engine, the demand engine, the quality system, the fit engine and
                the NPS loop is not a Centre of Excellence — it is the company. It becomes a delivery
                queue, functions become passive recipients, and P&amp;L accountability is vacuumed out of
                the line. Five brands with opposite operating logics also mean a single platform logic
                will be wrong for at least two, so pods tune to brand context while the centre owns only
                the standards.
              </p>
            </div>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left">
              <thead>
                <tr className="border-b border-black/[0.06] text-[10px] uppercase tracking-[0.1em] text-pwc-slate/60">
                  <th className="py-2.5 pr-4 font-semibold">Workstream</th>
                  {RACI_COLS.map((c) => (
                    <th key={c.k} className="px-2 py-2.5 text-center font-semibold">
                      {c.l}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-black/[0.05]">
                {RACI.map((r, ri) => (
                  <tr key={r.workstream} className="transition-colors hover:bg-pwc-light/50">
                    <td className="py-2.5 pr-4 text-[12.5px] font-semibold">{r.workstream}</td>
                    {RACI_COLS.map((c, ci) => {
                      const v = r[c.k];
                      return (
                        <td key={c.k} className="px-2 py-2.5 text-center">
                          <motion.span
                            initial={{ opacity: 0, scale: 0.7 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: (ri * 6 + ci) * 0.012 }}
                            className={cn(
                              "inline-grid h-6 w-6 place-items-center rounded text-[11px] font-bold",
                              raciTone[v]
                            )}
                          >
                            {v}
                          </motion.span>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="mt-3 flex flex-wrap gap-3 text-[10.5px] text-pwc-slate/70">
              <span><strong>A</strong> Accountable — owns the outcome, exactly one per workstream</span>
              <span><strong>R</strong> Responsible — does the work</span>
              <span><strong>C</strong> Consulted</span>
              <span><strong>I</strong> Informed</span>
            </div>
          </div>
        )}
      </Panel>

      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        <Panel
          className="lg:col-span-2"
          title="Risk register"
          desc="Every mitigation is a design feature already in the plan, not a contingency to be invented later."
          pad={false}
        >
          <div className="divide-y divide-black/[0.06]">
            {RISKS.map((r, i) => (
              <motion.div
                key={r.area}
                initial={{ opacity: 0, x: 8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.06 }}
                className="px-5 py-3.5 transition-colors hover:bg-pwc-light/50"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="neutral">{r.area}</Badge>
                  <Badge variant={r.li.includes("VH") ? "risk" : r.li.startsWith("H") ? "warn" : "outline"}>
                    L / I {r.li}
                  </Badge>
                  <span className="ml-auto text-[10.5px] text-pwc-slate/60">Owner · {r.owner}</span>
                </div>
                <div className="mt-1.5 text-[12.5px] font-semibold leading-snug">{r.risk}</div>
                <p className="mt-1 text-[11.5px] leading-relaxed text-pwc-slate/75">{r.mitigation}</p>
                <div className="mt-2 flex items-center gap-2.5">
                  <span className="w-[190px] shrink-0 truncate text-[10.5px] text-pwc-slate/60">
                    {r.ews}
                  </span>
                  <Progress
                    value={r.ewsValue}
                    delay={i * 0.05}
                    barClassName={r.ewsValue >= 80 ? "bg-pwc-teal" : r.ewsValue >= 55 ? "bg-pwc-orange" : "bg-pwc-rose"}
                  />
                  <span className="w-9 shrink-0 text-right text-[10.5px] tabular font-semibold">
                    {r.ewsValue}%
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </Panel>

        <Panel title="Red-line compliance" desc="Six constraints, each satisfied by a design feature.">
          <div className="space-y-2.5">
            {RED_LINES.map((r, i) => (
              <motion.div
                key={r.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07 }}
                className="rounded-lg border border-black/[0.07] bg-white p-3"
              >
                <div className="flex items-center gap-2">
                  <CircleCheck className="h-3.5 w-3.5 shrink-0 text-pwc-teal" />
                  <span className="font-mono text-[10px] font-semibold text-pwc-orange">{r.id}</span>
                  <span className="text-[12px] font-semibold">{r.name}</span>
                </div>
                <p className="mt-1 pl-[22px] text-[11px] leading-relaxed text-pwc-slate/75">{r.design}</p>
              </motion.div>
            ))}
          </div>
        </Panel>
      </div>

      {/* KPI dashboard */}
      <Panel
        className="mt-4"
        title="The 25-KPI dashboard"
        desc="Five buckets, each KPI with a baseline and a target. Governance without a scorecard degrades into a dashboard."
        right={
          <Badge variant="neutral">
            <ShieldAlert className="h-2.5 w-2.5" /> Bridge Council owned
          </Badge>
        }
      >
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {KPI_BUCKETS.map((b, i) => (
            <motion.div
              key={b.bucket}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07 }}
              className="rounded-lg border border-black/[0.07] bg-white p-3.5"
            >
              <div className="label-xs text-pwc-orangeDark">{b.bucket}</div>
              <div className="mt-2.5 space-y-2.5">
                {b.kpis.map((k) => (
                  <div key={k.k}>
                    <div className="text-[11.5px] font-medium leading-snug">{k.k}</div>
                    <div className="mt-0.5 flex items-baseline gap-1.5 text-[11px]">
                      <span className="text-pwc-slate/45 line-through">{k.from}</span>
                      <span className="text-pwc-slate/30">→</span>
                      <span className="font-semibold text-pwc-teal">{k.to}</span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </Panel>

      <Footnote>
        Governance charter, membership, quorum and wave-gate criteria at A-08; RACI at A-13; risk register
        at A-09; full 25-KPI dashboard with formulas at A-10. Demonstration mockup — early-warning values
        are simulated.
      </Footnote>
    </div>
  );
}
