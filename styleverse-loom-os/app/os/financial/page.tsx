"use client";

import * as React from "react";
import { motion } from "framer-motion";
import {
  Area,
  AreaChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ReferenceDot,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Banknote, PiggyBank, TrendingUp } from "lucide-react";
import { Footnote, PageHeader } from "@/components/shell";
import { Metric, Panel, StatCard } from "@/components/stat";
import { Badge } from "@/components/ui/badge";
import { Tabs } from "@/components/ui/tabs";
import { CASH_CURVE, EBITDA_BRIDGE, INVESTMENT, REVENUE_BRIDGE, SCENARIOS } from "@/data/loom";
import { cn } from "@/lib/utils";

const TYPE_COLOR: Record<string, string> = {
  total: "#2D2D2D",
  market: "#B9B9B9",
  self: "#F26B21",
  drag: "#D93954",
};

function Waterfall({ data, unitLabel }: { data: typeof REVENUE_BRIDGE; unitLabel: string }) {
  // Compute cumulative positions.
  let running = 0;
  const bars = data.map((d) => {
    if (d.type === "total") {
      running = d.value;
      return { ...d, start: 0, end: d.value };
    }
    const start = running;
    running += d.value;
    return { ...d, start: Math.min(start, running), end: Math.max(start, running) };
  });
  // Truncated axis: against a ₹5,600 Cr base, a +₹91 Cr step is invisible on a
  // zero-based scale, so the floor sits just below the smallest value shown.
  const lows = bars.map((b) => (b.type === "total" ? b.value : b.start));
  const base = Math.min(...lows) * 0.9;
  const top = Math.max(...bars.map((b) => b.end)) * 1.03;
  const range = top - base;

  return (
    <div>
      <div className="flex h-[260px] items-end gap-1.5 pt-5">
        {bars.map((b, i) => {
          const start = b.type === "total" ? base : b.start;
          const h = ((b.end - start) / range) * 100;
          const bottom = ((start - base) / range) * 100;
          return (
            <div key={b.label + i} className="group relative h-full flex-1">
              <motion.div
                initial={{ opacity: 0, scaleY: 0 }}
                animate={{ opacity: 1, scaleY: 1 }}
                transition={{ duration: 0.55, delay: 0.1 + i * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className={cn("absolute inset-x-0 rounded-[3px]", b.type === "total" && "rounded-md")}
                style={{
                  height: `${Math.max(h, 1.2)}%`,
                  bottom: `${bottom}%`,
                  background: TYPE_COLOR[b.type],
                  transformOrigin: "bottom",
                }}
              >
                <span
                  className={cn(
                    "absolute -top-[18px] left-1/2 -translate-x-1/2 whitespace-nowrap text-[10px] font-semibold tabular",
                    b.type === "drag" ? "text-pwc-rose" : b.type === "total" ? "text-pwc-charcoal" : "text-pwc-slate"
                  )}
                >
                  {b.type === "total"
                    ? b.value.toLocaleString("en-IN")
                    : `${b.value > 0 ? "+" : ""}${b.value}`}
                </span>
              </motion.div>
            </div>
          );
        })}
      </div>
      <div className="mt-2 flex gap-1.5">
        {bars.map((b, i) => (
          <div
            key={b.label + i}
            className="flex-1 text-center text-[9px] leading-tight text-pwc-slate/65"
          >
            {b.label}
          </div>
        ))}
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-4 border-t border-black/[0.06] pt-3 text-[10.5px] text-pwc-slate/70">
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-sm" style={{ background: TYPE_COLOR.market }} /> Market momentum
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-sm" style={{ background: TYPE_COLOR.self }} /> Self-generated
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-sm" style={{ background: TYPE_COLOR.drag }} /> Drag
        </span>
        <span className="ml-auto">{unitLabel} · vertical axis truncated to keep steps legible</span>
      </div>
    </div>
  );
}

export default function FinancialPage() {
  const [bridge, setBridge] = React.useState("revenue");
  const totalInvestment = INVESTMENT.reduce((a, i) => a + i.value, 0);

  return (
    <div>
      <PageHeader
        eyebrow="Financial impact · Q4E"
        title="₹200 Cr in, ₹301 Cr a year out — and the largest line is data, not AI"
        subtitle="Fashion has almost no history per SKU, so the demand model must work at attribute level, and nothing works at attribute level without a consistent taxonomy. Only 39% of the uplift comes from market momentum; ₹514 Cr net is self-generated."
        right={
          <>
            <Badge variant="default">Sums to exactly ₹200 Cr</Badge>
            <Badge variant="success">Break-even M15</Badge>
          </>
        }
      />

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatCard
          label="Run-rate EBITDA"
          value={833}
          prefix="₹"
          suffix=" Cr"
          delta="+₹301 Cr/yr"
          sub="12.93% margin, from 9.5%"
          icon={TrendingUp}
          index={0}
          accent
        />
        <StatCard
          label="FY25 reported EBITDA"
          value={698}
          prefix="₹"
          suffix=" Cr"
          delta="10.8% at 55% ramp"
          deltaTone="flat"
          sub="both figures stated, not blended"
          icon={PiggyBank}
          index={1}
        />
        <StatCard
          label="Investment deployed"
          value={200}
          prefix="₹"
          suffix=" Cr"
          delta="Board cap"
          deltaTone="flat"
          sub="including ₹4 Cr contingency"
          icon={Banknote}
          index={2}
        />
        <StatCard
          label="Blended payback"
          value={14}
          suffix=" months"
          delta="9 workstreams"
          deltaTone="flat"
          sub="cumulative cash break-even M15"
          icon={TrendingUp}
          index={3}
        />
      </div>

      <Panel
        className="mt-4"
        title={bridge === "revenue" ? "Revenue bridge · FY24 → FY25" : "EBITDA bridge · run-rate"}
        desc={
          bridge === "revenue"
            ? "The bridge sums to the 15% mandate exactly. ₹326 Cr of the ₹840 Cr uplift is market momentum; the rest the programme generates."
            : "₹532 Cr to ₹833 Cr. Sensitivity on incremental contribution margin (20 / 25 / 30%) gives ₹791 / ₹833 / ₹875 Cr."
        }
        right={
          <Tabs
            size="sm"
            active={bridge}
            onChange={setBridge}
            tabs={[
              { id: "revenue", label: "Revenue" },
              { id: "ebitda", label: "EBITDA" },
            ]}
          />
        }
      >
        <Waterfall
          data={bridge === "revenue" ? REVENUE_BRIDGE : EBITDA_BRIDGE}
          unitLabel="₹ Cr"
        />
      </Panel>

      <div className="mt-4 grid gap-4 lg:grid-cols-5">
        <Panel
          className="lg:col-span-3"
          title="Cumulative net cash position"
          desc="Front-loaded ₹200 Cr · value inflection Month 9 · cash break-even Month 15 · run-rate +₹301 Cr a year."
        >
          <div className="h-[260px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={CASH_CURVE} margin={{ top: 10, right: 12, left: -18, bottom: 0 }}>
                <defs>
                  <linearGradient id="pos" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#F26B21" stopOpacity={0.3} />
                    <stop offset="100%" stopColor="#F26B21" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="#EEE" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#8a8a8a" }} axisLine={false} tickLine={false} />
                <YAxis
                  tick={{ fontSize: 11, fill: "#8a8a8a" }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v) => `${v}`}
                />
                <Tooltip
                  formatter={(v: number) => [`₹${v} Cr`, "cumulative net cash"]}
                  contentStyle={{
                    borderRadius: 8,
                    border: "1px solid rgba(0,0,0,0.08)",
                    fontSize: 12,
                    boxShadow: "0 8px 24px -8px rgba(16,24,40,0.16)",
                  }}
                />
                <ReferenceLine y={0} stroke="#2D2D2D" strokeWidth={1} />
                <Area
                  type="monotone"
                  dataKey="cash"
                  stroke="#F26B21"
                  strokeWidth={2.6}
                  fill="url(#pos)"
                  dot={{ r: 2.5 }}
                />
                <ReferenceDot x="M15" y={0} r={6} fill="#0F7B6C" stroke="#fff" strokeWidth={2} />
                <ReferenceDot x="M9" y={-142} r={5} fill="#D93954" stroke="#fff" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
            <Metric label="Trough" value="−₹142 Cr · M9" tone="bad" />
            <Metric label="Break-even" value="Month 15" tone="good" />
            <Metric label="M36 cumulative" value="₹800 Cr" tone="good" />
            <Metric label="AI ROI at M36" value="4.0×" tone="good" />
          </div>
        </Panel>

        <Panel
          className="lg:col-span-2"
          title="₹200 Cr allocation"
          desc="The allocation makes an argument: the largest single line is the data foundation, not an AI capability."
        >
          <div className="h-[168px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={INVESTMENT}
                  dataKey="value"
                  nameKey="item"
                  innerRadius={48}
                  outerRadius={78}
                  paddingAngle={1.5}
                  stroke="#fff"
                  strokeWidth={2}
                >
                  {INVESTMENT.map((_, i) => (
                    <Cell
                      key={i}
                      fill={
                        i === 0
                          ? "#F26B21"
                          : `rgba(45,45,45,${Math.max(0.14, 0.72 - i * 0.075)})`
                      }
                    />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(v: number, n: string) => [`₹${v} Cr`, n]}
                  contentStyle={{
                    borderRadius: 8,
                    border: "1px solid rgba(0,0,0,0.08)",
                    fontSize: 12,
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="-mt-[102px] mb-[66px] text-center">
              <div className="font-display text-[20px] font-semibold tabular">₹{totalInvestment}</div>
              <div className="label-xs">Cr · FY25</div>
            </div>
          </div>

          <div className="mt-2 space-y-1">
            {INVESTMENT.map((it, i) => (
              <motion.div
                key={it.item}
                initial={{ opacity: 0, x: 8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.15 + i * 0.05 }}
                className="group flex items-center gap-2.5 rounded-md px-2 py-1.5 transition-colors hover:bg-pwc-light/70"
                title={it.note}
              >
                <span
                  className="h-2 w-2 shrink-0 rounded-sm"
                  style={{
                    background: i === 0 ? "#F26B21" : `rgba(45,45,45,${Math.max(0.14, 0.72 - i * 0.075)})`,
                  }}
                />
                <span className={cn("flex-1 truncate text-[11.5px]", i === 0 && "font-semibold")}>
                  {it.item}
                </span>
                <span className="shrink-0 text-[11.5px] font-semibold tabular">₹{it.value} Cr</span>
              </motion.div>
            ))}
          </div>
        </Panel>
      </div>

      <Panel
        className="mt-4"
        title="Scenarios"
        desc="The three scenarios differ almost entirely on one input: the incremental contribution margin the business earns on recovered and net-new revenue. Everything else compounds from there."
      >
        <div className="overflow-x-auto">
          <table className="w-full min-w-[520px] text-left">
            <thead>
              <tr className="border-b border-black/[0.06] text-[10px] uppercase tracking-[0.1em] text-pwc-slate/60">
                <th className="py-2.5 pr-4 font-semibold">Metric</th>
                <th className="px-4 py-2.5 text-center font-semibold">Conservative</th>
                <th className="px-4 py-2.5 text-center font-semibold text-pwc-orange">Base</th>
                <th className="px-4 py-2.5 text-center font-semibold">Aggressive</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/[0.05]">
              {SCENARIOS.map((s, i) => (
                <motion.tr
                  key={s.metric}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.05 }}
                  className="transition-colors hover:bg-pwc-light/50"
                >
                  <td className="py-2.5 pr-4 text-[12.5px] font-medium">{s.metric}</td>
                  <td className="px-4 py-2.5 text-center text-[12.5px] tabular text-pwc-slate/70">
                    {s.conservative}
                  </td>
                  <td className="px-4 py-2.5 text-center">
                    <span className="inline-block rounded bg-pwc-orangeSoft px-2.5 py-0.5 text-[12.5px] font-semibold tabular text-pwc-orangeDark">
                      {s.base}
                    </span>
                  </td>
                  <td className="px-4 py-2.5 text-center text-[12.5px] tabular text-pwc-slate/70">
                    {s.aggressive}
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>

      <Footnote>
        Run-rate EBITDA ₹833 Cr = 12.93%; FY25 reported ₹698 Cr = 10.8% at a 55% ramp — both stated.
        Investment sums to ₹200 Cr including ₹4 Cr contingency. J-curve illustrative; assumptions A1–A13
        at A-01. Demonstration mockup for a case competition, not a financial model of a real company.
      </Footnote>
    </div>
  );
}
