"use client";

import * as React from "react";
import { motion } from "framer-motion";
import {
  Area,
  AreaChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  RadialBar,
  RadialBarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  AlertTriangle,
  ArrowRight,
  Banknote,
  Bell,
  CircleDot,
  Info,
  Layers,
  Sparkles,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";
import Link from "next/link";
import { Footnote, PageHeader } from "@/components/shell";
import { Metric, Panel, StatCard } from "@/components/stat";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { ADOPTION, ALERTS, BRANDS, HEADLINE, PHASING, REGIONS } from "@/data/loom";
import { cn } from "@/lib/utils";

const statusTone: Record<string, string> = {
  live: "#0F7B6C",
  scaling: "#F26B21",
  pilot: "#E0A800",
  planned: "#9A9A9A",
};

export default function DashboardPage() {
  const [selectedRegion, setSelectedRegion] = React.useState<string | null>("North & NCR");
  const region = REGIONS.find((r) => r.name === selectedRegion);

  return (
    <div>
      <PageHeader
        eyebrow="CEO Command Center"
        title="One decision layer across 28,000 people and 8,000 SKUs"
        subtitle="Month 15 of 36. Wave 1 is scaling, Wave 2 has been released by the Bridge Council, and the ₹720 Cr leakage is closing faster than the ₹200 Cr is being spent."
        right={
          <>
            <Badge variant="neutral">FY25 · Q3 view</Badge>
            <Link href="/os/financial">
              <Button variant="outline" size="sm">
                Financial impact <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            </Link>
          </>
        }
      />

      {/* KPI row */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-5">
        <StatCard
          label="Revenue run-rate"
          value={HEADLINE.revenue}
          prefix="₹"
          suffix=" Cr"
          delta="+15.0%"
          sub={`from ₹${HEADLINE.revenueBase} Cr · exactly on mandate`}
          icon={TrendingUp}
          index={0}
          accent
        />
        <StatCard
          label="EBITDA margin"
          value={12.9}
          suffix="%"
          decimals={1}
          delta="+343 bps"
          sub="₹532 Cr → ₹833 Cr run-rate"
          icon={Layers}
          index={1}
        />
        <StatCard
          label="Routine work automated"
          value={39.4}
          suffix="%"
          decimals={1}
          delta="ceiling 40%"
          deltaTone="flat"
          sub="phased 19.4 / 36.2 / 39.4"
          icon={Sparkles}
          index={2}
        />
        <StatCard
          label="FTE redeployed"
          value={HEADLINE.redeployed}
          delta="0 layoffs"
          sub="into 21 named destination roles"
          icon={Users}
          index={3}
        />
        <StatCard
          label="Cumulative cash"
          value={0}
          prefix="₹"
          suffix=" Cr"
          delta="break-even M15"
          sub="₹200 Cr in · ₹301 Cr/yr out"
          icon={Banknote}
          index={4}
        />
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        {/* Global operations */}
        <Panel
          className="lg:col-span-2"
          title="Global operations"
          desc="200 stores, 30 facilities, three geographies. Deployment status by region."
          right={
            <div className="flex items-center gap-3">
              {(["live", "scaling", "pilot", "planned"] as const).map((s) => (
                <span key={s} className="flex items-center gap-1.5 text-[10px] capitalize text-pwc-slate/70">
                  <span className="h-1.5 w-1.5 rounded-full" style={{ background: statusTone[s] }} />
                  {s}
                </span>
              ))}
            </div>
          }
        >
          <div className="relative h-[268px] overflow-hidden rounded-lg border border-black/[0.06] bg-[#FBFBFB] grid-paper">
            <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" preserveAspectRatio="none">
              {REGIONS.map((r, i) =>
                REGIONS.slice(i + 1).map((r2) => (
                  <line
                    key={`${r.name}-${r2.name}`}
                    x1={r.x}
                    y1={r.y}
                    x2={r2.x}
                    y2={r2.y}
                    stroke="#2D2D2D"
                    strokeOpacity="0.06"
                    strokeWidth="0.18"
                  />
                ))
              )}
            </svg>
            {REGIONS.map((r, i) => {
              const active = selectedRegion === r.name;
              return (
                <button
                  key={r.name}
                  onClick={() => setSelectedRegion(r.name)}
                  className="absolute -translate-x-1/2 -translate-y-1/2"
                  style={{ left: `${r.x}%`, top: `${r.y}%` }}
                >
                  <motion.span
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.15 + i * 0.08, type: "spring", stiffness: 300, damping: 20 }}
                    className="relative flex items-center justify-center"
                  >
                    {r.status !== "planned" && (
                      <span
                        className="absolute h-4 w-4 animate-pulseRing rounded-full"
                        style={{ background: statusTone[r.status], opacity: 0.35 }}
                      />
                    )}
                    <span
                      className={cn(
                        "relative block rounded-full ring-2 ring-white transition-all",
                        active ? "h-4 w-4" : "h-3 w-3"
                      )}
                      style={{ background: statusTone[r.status] }}
                    />
                  </motion.span>
                  <span
                    className={cn(
                      "mt-1.5 block whitespace-nowrap text-[10px] font-semibold transition-colors",
                      active ? "text-pwc-charcoal" : "text-pwc-slate/60"
                    )}
                  >
                    {r.name}
                  </span>
                </button>
              );
            })}

            {region && (
              <motion.div
                key={region.name}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="absolute bottom-3 left-3 w-[220px] rounded-lg border border-black/[0.08] bg-white/95 p-3 shadow-lift backdrop-blur"
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-[13px] font-semibold">{region.name}</span>
                  <Badge
                    variant={
                      region.status === "live" ? "success" : region.status === "scaling" ? "default" : "neutral"
                    }
                  >
                    {region.status}
                  </Badge>
                </div>
                <div className="mt-2.5 grid grid-cols-3 gap-2 text-center">
                  <div>
                    <div className="font-display text-[15px] font-semibold tabular">{region.stores}</div>
                    <div className="label-xs">stores</div>
                  </div>
                  <div>
                    <div className="font-display text-[15px] font-semibold tabular text-pwc-orange">
                      {region.live}
                    </div>
                    <div className="label-xs">on Loom</div>
                  </div>
                  <div>
                    <div className="font-display text-[15px] font-semibold tabular">
                      {region.fte.toLocaleString("en-IN")}
                    </div>
                    <div className="label-xs">FTE</div>
                  </div>
                </div>
                <Progress value={(region.live / region.stores) * 100} className="mt-2.5" />
              </motion.div>
            )}
          </div>
        </Panel>

        {/* Executive alerts */}
        <Panel
          title="Executive alerts"
          desc="Decisions the Bridge Council has escalated to the CEO."
          right={
            <Badge variant="default">
              <Bell className="h-2.5 w-2.5" /> 4 open
            </Badge>
          }
          pad={false}
        >
          <div className="divide-y divide-black/[0.06]">
            {ALERTS.map((a, i) => (
              <motion.div
                key={a.title}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + i * 0.1 }}
                className="group cursor-pointer px-5 py-3 transition-colors hover:bg-pwc-light/60"
              >
                <div className="flex items-start gap-2.5">
                  <span
                    className={cn(
                      "mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded",
                      a.level === "action" && "bg-pwc-orangeSoft text-pwc-orange",
                      a.level === "warn" && "bg-pwc-amber/15 text-[#8a6800]",
                      a.level === "info" && "bg-pwc-light text-pwc-slate/70"
                    )}
                  >
                    {a.level === "action" ? (
                      <Zap className="h-3 w-3" />
                    ) : a.level === "warn" ? (
                      <AlertTriangle className="h-3 w-3" />
                    ) : (
                      <Info className="h-3 w-3" />
                    )}
                  </span>
                  <div className="min-w-0">
                    <div className="text-[12.5px] font-semibold leading-snug text-pwc-charcoal">
                      {a.title}
                    </div>
                    <p className="mt-0.5 text-[11.5px] leading-relaxed text-pwc-slate/70">{a.body}</p>
                    <div className="mt-1.5 flex items-center gap-2 text-[10px] text-pwc-slate/50">
                      <span className="font-semibold text-pwc-orange/80">{a.module}</span>
                      <CircleDot className="h-2 w-2" />
                      <span>{a.time} ago</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </Panel>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        {/* Brand health */}
        <Panel
          className="lg:col-span-2"
          title="Brand health"
          desc="Five brands, five operating logics. Intensity of AI differs by brand; the architecture does not."
          pad={false}
        >
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-black/[0.06] text-[10px] uppercase tracking-[0.1em] text-pwc-slate/60">
                  <th className="px-5 py-2.5 font-semibold">Brand</th>
                  <th className="px-3 py-2.5 text-right font-semibold">Rev ₹Cr</th>
                  <th className="px-3 py-2.5 text-right font-semibold">NPS</th>
                  <th className="px-3 py-2.5 text-right font-semibold">Returns</th>
                  <th className="px-3 py-2.5 text-right font-semibold">Repeat</th>
                  <th className="px-5 py-2.5 font-semibold">Autonomy posture</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/[0.05]">
                {BRANDS.map((b, i) => (
                  <motion.tr
                    key={b.name}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.15 + i * 0.07 }}
                    className="group transition-colors hover:bg-pwc-light/60"
                  >
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-2.5">
                        <span className="h-6 w-1 rounded-full" style={{ background: b.color }} />
                        <div>
                          <div className="text-[12.5px] font-semibold">{b.name}</div>
                          <div className="text-[10.5px] text-pwc-slate/60">{b.share}% of revenue</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-3 py-3 text-right text-[12.5px] tabular">{b.revenue}</td>
                    <td className="px-3 py-3 text-right">
                      <span className="text-[12.5px] font-semibold tabular">{b.nps}</span>
                      {b.npsTarget > b.nps && (
                        <span className="ml-1 text-[10.5px] text-pwc-teal">→{b.npsTarget}</span>
                      )}
                    </td>
                    <td className="px-3 py-3 text-right">
                      <span
                        className={cn(
                          "text-[12.5px] font-semibold tabular",
                          b.returns >= 20 ? "text-pwc-rose" : b.returns <= 10 ? "text-pwc-teal" : ""
                        )}
                      >
                        {b.returns}%
                      </span>
                    </td>
                    <td className="px-3 py-3 text-right text-[12.5px] tabular">{b.repeat}%</td>
                    <td className="px-5 py-3 text-[11.5px] text-pwc-slate/75">{b.posture}</td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </Panel>

        {/* Transformation progress */}
        <Panel
          title="Transformation progress"
          desc="Automation phasing against the 40% ceiling."
        >
          <div className="h-[130px]">
            <ResponsiveContainer width="100%" height="100%">
              <RadialBarChart
                innerRadius="52%"
                outerRadius="100%"
                data={[{ name: "auto", value: 39.4, fill: "#F26B21" }]}
                startAngle={210}
                endAngle={-30}
              >
                <RadialBar dataKey="value" background={{ fill: "#EFEFEF" }} cornerRadius={8} />
              </RadialBarChart>
            </ResponsiveContainer>
            <div className="-mt-[86px] mb-[46px] text-center">
              <div className="font-display text-[24px] font-semibold tabular text-pwc-charcoal">39.4%</div>
              <div className="label-xs">of routine work</div>
            </div>
          </div>

          <div className="mt-1 space-y-2.5">
            {PHASING.map((p, i) => (
              <div key={p.wave}>
                <div className="mb-1 flex items-center justify-between text-[11px]">
                  <span className="font-medium text-pwc-slate">{p.wave}</span>
                  <span className="tabular font-semibold">{p.pct}%</span>
                </div>
                <Progress
                  value={(p.pct / 40) * 100}
                  delay={i * 0.12}
                  barClassName={i === 2 ? "bg-pwc-orange" : "bg-pwc-orange/50"}
                />
                <div className="mt-1 text-[10px] text-pwc-slate/55">
                  {p.fte.toLocaleString("en-IN")} FTE-equivalents · {p.hours} mn hrs released
                </div>
              </div>
            ))}
          </div>
        </Panel>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        {/* Adoption */}
        <Panel
          className="lg:col-span-2"
          title="AI adoption"
          desc="Wave 1 adoption against models promoted to production. Adoption is a wave gate, not a report."
        >
          <div className="h-[190px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={ADOPTION} margin={{ top: 6, right: 8, left: -22, bottom: 0 }}>
                <defs>
                  <linearGradient id="ad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#F26B21" stopOpacity={0.28} />
                    <stop offset="100%" stopColor="#F26B21" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="#EEE" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#8a8a8a" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "#8a8a8a" }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    borderRadius: 8,
                    border: "1px solid rgba(0,0,0,0.08)",
                    fontSize: 12,
                    boxShadow: "0 8px 24px -8px rgba(16,24,40,0.16)",
                  }}
                />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Area
                  type="monotone"
                  dataKey="wave1"
                  name="Wave 1 adoption %"
                  stroke="#F26B21"
                  strokeWidth={2.2}
                  fill="url(#ad)"
                />
                <Line
                  type="monotone"
                  dataKey="models"
                  name="Models in production"
                  stroke="#1F3552"
                  strokeWidth={2}
                  dot={{ r: 2.5 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
            <Metric label="Adoption, Wave 1" value="82%" tone="good" />
            <Metric label="Override rate" value="11.4%" tone="good" />
            <Metric label="Models in production" value="41" />
            <Metric label="Decision latency" value="4.2 hrs" tone="good" />
          </div>
        </Panel>

        <Panel title="Zero-Layoff ledger" desc="The commitment, tracked as arithmetic.">
          <div className="space-y-3">
            {[
              { k: "Capacity released", v: "6,058 FTE-eq", p: 100 },
              { k: "Named destination roles", v: "21 of 21", p: 100 },
              { k: "Redeployment complete", v: "3,241 of 6,058", p: 53 },
              { k: "Bridge programmes funded", v: "21 of 21", p: 100 },
              { k: "Involuntary exits", v: "0", p: 0 },
            ].map((r, i) => (
              <div key={r.k}>
                <div className="mb-1 flex items-center justify-between text-[11.5px]">
                  <span className="text-pwc-slate">{r.k}</span>
                  <span className="font-semibold tabular">{r.v}</span>
                </div>
                <Progress
                  value={r.p}
                  delay={i * 0.1}
                  barClassName={r.p === 100 ? "bg-pwc-teal" : "bg-pwc-orange"}
                />
              </div>
            ))}
          </div>
          <div className="mt-4 rounded-lg border border-pwc-orange/20 bg-pwc-orangeSoft/60 p-3">
            <div className="label-xs text-pwc-orangeDark">Named-Destination Rule</div>
            <p className="mt-1 text-[11.5px] leading-relaxed text-pwc-slate">
              No automation goes live in a function until every FTE-equivalent it releases has a named
              role, a funded bridge and a start date.
            </p>
          </div>
        </Panel>
      </div>

      <Footnote>
        Demonstration mockup for the PwC Challenge 8th Edition. Values derive from case Exhibits 1–5 and
        the assumption register (A-01). Static data only — no backend, database or live integration.
      </Footnote>
    </div>
  );
}
