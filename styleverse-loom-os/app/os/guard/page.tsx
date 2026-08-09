"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  Clock,
  FileCheck2,
  Gavel,
  Scale,
  ShieldCheck,
  UserCheck,
  X,
} from "lucide-react";
import { Footnote, PageHeader } from "@/components/shell";
import { Panel } from "@/components/stat";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { APPROVALS, AUDIT_TIMELINE, AUTONOMY_CLASSES, COMPLIANCE } from "@/data/loom";
import { cn } from "@/lib/utils";

export default function GuardPage() {
  const [queue, setQueue] = React.useState(APPROVALS);
  const [toast, setToast] = React.useState<string | null>(null);

  function resolve(id: string, action: "approved" | "returned") {
    const item = queue.find((q) => q.id === id);
    setQueue((q) => q.filter((x) => x.id !== id));
    setToast(`${id} ${action} · logged to the immutable audit trail${item ? ` · ${item.module}` : ""}`);
    setTimeout(() => setToast(null), 3200);
  }

  return (
    <div>
      <PageHeader
        eyebrow="Loom Guard · Governance, trust & compliance"
        title="Validating everything is not oversight — it is rubber-stamping"
        subtitle="“AI recommends, human validates” does not survive 8,000 SKUs. Autonomy is set by value at risk × confidence × novelty, so human attention lands where being wrong is expensive."
        right={
          <>
            <Badge variant="success">
              <ShieldCheck className="h-2.5 w-2.5" /> 41 models · 100% registered
            </Badge>
            <Badge variant="neutral">NIST AI RMF spine</Badge>
          </>
        }
      />

      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="fixed right-6 top-20 z-50 flex items-center gap-2.5 rounded-lg border border-black/[0.08] bg-white px-4 py-3 shadow-lift"
          >
            <CheckCircle2 className="h-4 w-4 text-pwc-teal" />
            <span className="text-[12px] font-medium text-pwc-charcoal">{toast}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid gap-4 lg:grid-cols-5">
        {/* Approval queue */}
        <Panel
          className="lg:col-span-3"
          title="Approval queue"
          desc="Human-in-the-loop workflows, routed by autonomy class rather than by seniority."
          right={<Badge variant="default">{queue.length} pending</Badge>}
          pad={false}
        >
          <div className="divide-y divide-black/[0.06]">
            <AnimatePresence initial={false}>
              {queue.map((a) => (
                <motion.div
                  key={a.id}
                  layout
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, height: 0, marginTop: 0, paddingTop: 0, paddingBottom: 0 }}
                  className="flex flex-wrap items-start justify-between gap-3 px-5 py-3.5 transition-colors hover:bg-pwc-light/50"
                >
                  <div className="min-w-0 max-w-lg">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-[10.5px] text-pwc-slate/60">{a.id}</span>
                      <Badge variant="neutral">{a.module}</Badge>
                      <Badge
                        variant={
                          a.risk === "high" ? "risk" : a.risk === "med" ? "warn" : "success"
                        }
                      >
                        {a.tier}
                      </Badge>
                    </div>
                    <div className="mt-1 text-[12.5px] font-semibold leading-snug">{a.title}</div>
                    <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[10.5px] text-pwc-slate/60">
                      <span className="inline-flex items-center gap-1">
                        <UserCheck className="h-3 w-3" /> {a.owner}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3 w-3" /> {a.age}
                      </span>
                      <span>Value {a.value}</span>
                      <span
                        className={cn(
                          "font-semibold",
                          a.confidence < 0.75 ? "text-pwc-amber" : "text-pwc-teal"
                        )}
                      >
                        confidence {a.confidence.toFixed(2)}
                      </span>
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    <Button size="sm" variant="outline" onClick={() => resolve(a.id, "returned")}>
                      <X className="h-3.5 w-3.5" /> Return
                    </Button>
                    <Button size="sm" onClick={() => resolve(a.id, "approved")}>
                      <CheckCircle2 className="h-3.5 w-3.5" /> Approve
                    </Button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
            {queue.length === 0 && (
              <div className="grid place-items-center px-5 py-12 text-center">
                <div>
                  <CheckCircle2 className="mx-auto h-6 w-6 text-pwc-teal" />
                  <p className="mt-2 text-[12.5px] font-semibold">Queue cleared</p>
                  <p className="mt-1 text-[11.5px] text-pwc-slate/65">
                    Every decision logged with its class, confidence and signatory.
                  </p>
                  <Button size="sm" variant="outline" className="mt-3" onClick={() => setQueue(APPROVALS)}>
                    Reset demo queue
                  </Button>
                </div>
              </div>
            )}
          </div>
        </Panel>

        {/* Autonomy ladder */}
        <Panel
          className="lg:col-span-2"
          title="Autonomy envelope"
          desc="Eleven classes, collapsed into four tiers of increasing human control."
        >
          <div className="space-y-2.5">
            {AUTONOMY_CLASSES.map((c, i) => (
              <motion.div
                key={c.tier}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.09 }}
                className="rounded-lg border border-black/[0.07] p-3.5"
                style={{ borderLeftColor: c.color, borderLeftWidth: 3 }}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[12.5px] font-semibold">{c.tier}</span>
                  <span className="flex gap-0.5">
                    {[1, 2, 3, 4].map((n) => (
                      <span
                        key={n}
                        className="h-1.5 w-3 rounded-full"
                        style={{ background: n <= c.control ? c.color : "rgba(0,0,0,0.08)" }}
                      />
                    ))}
                  </span>
                </div>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {c.decisions.map((d) => (
                    <span
                      key={d}
                      className="rounded bg-pwc-light px-2 py-0.5 text-[10.5px] text-pwc-slate"
                    >
                      {d}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
          <div className="mt-4 flex items-start gap-2 rounded-lg border border-pwc-orange/20 bg-pwc-orangeSoft/60 p-3">
            <Gavel className="mt-0.5 h-3.5 w-3.5 shrink-0 text-pwc-orange" />
            <p className="text-[11px] leading-relaxed text-pwc-slate">
              Two rules are encoded, not promised: no decision touching an employee's role, and no
              decision touching a creative signature, is ever auto-executed. We could automate a ₹50 L
              buy. We do not.
            </p>
          </div>
        </Panel>
      </div>

      {/* Compliance */}
      <div className="mt-4 grid gap-4 lg:grid-cols-4">
        {COMPLIANCE.map((c, i) => (
          <motion.div
            key={c.name}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="rounded-xl border border-black/[0.07] bg-white p-4 shadow-card transition-shadow hover:shadow-lift"
          >
            <div className="flex items-start justify-between gap-2">
              <Scale className="h-4 w-4 text-pwc-orange" />
              <Badge
                variant={
                  c.tone === "success" ? "success" : c.tone === "warn" ? "warn" : "neutral"
                }
              >
                {c.status}
              </Badge>
            </div>
            <div className="mt-2.5 font-display text-[14px] font-semibold leading-tight">{c.name}</div>
            <div className="mt-0.5 text-[10.5px] font-medium text-pwc-slate/70">{c.deadline}</div>
            <p className="mt-2 text-[11px] leading-relaxed text-pwc-slate/75">{c.detail}</p>
            <div className="mt-3">
              <div className="mb-1 flex justify-between text-[10.5px]">
                <span className="text-pwc-slate/60">Coverage</span>
                <span className="font-semibold tabular">{c.coverage}%</span>
              </div>
              <Progress
                value={c.coverage}
                delay={i * 0.08}
                barClassName={c.coverage === 100 ? "bg-pwc-teal" : "bg-pwc-orange"}
              />
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        {/* Audit timeline */}
        <Panel
          className="lg:col-span-2"
          title="Audit timeline · today"
          desc="Every promotion, override, disclosure and gate, with its signatory. The model inventory is maintained in the PwC agent OS registry."
          pad={false}
        >
          <div className="px-5 py-4">
            <div className="relative pl-6">
              <div className="absolute bottom-2 left-[7px] top-2 w-px bg-black/[0.09]" />
              {AUDIT_TIMELINE.map((e, i) => (
                <motion.div
                  key={e.time}
                  initial={{ opacity: 0, x: 8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08 }}
                  className="relative pb-4 last:pb-0"
                >
                  <span
                    className={cn(
                      "absolute -left-6 top-1 h-[15px] w-[15px] rounded-full border-2 border-white",
                      i === 0 ? "bg-pwc-orange" : "bg-pwc-slate/30"
                    )}
                  />
                  <div className="flex flex-wrap items-baseline gap-2">
                    <span className="font-mono text-[11px] font-semibold text-pwc-slate">{e.time}</span>
                    <Badge variant="neutral">{e.tag}</Badge>
                  </div>
                  <div className="mt-0.5 text-[12.5px] leading-snug">{e.event}</div>
                  <div className="mt-0.5 text-[10.5px] text-pwc-slate/60">Signatory · {e.actor}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </Panel>

        <Panel title="IP & customer trust" desc="What protects brand authenticity while AI scales.">
          <div className="space-y-3">
            {[
              {
                icon: FileCheck2,
                t: "Disclosure on every AI touchpoint",
                d: "“Styled with AI. Chosen by people.” — Article 50 compliant, machine-marked imagery.",
              },
              {
                icon: Scale,
                t: "Licensed trend data, never scraped",
                d: "Stylumia, EDITED and DataWeave under contract. Provenance recorded per signal.",
              },
              {
                icon: ShieldCheck,
                t: "Human authorship in the design record",
                d: "Indian copyright requires human authorship, so only human-modified derivatives enter the record.",
              },
              {
                icon: UserCheck,
                t: "Maison Luxe human-authored guarantee",
                d: "Contractual and publishable. It protects an NPS of 62 and an 8% return rate.",
              },
            ].map((r, i) => {
              const Icon = r.icon;
              return (
                <motion.div
                  key={r.t}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.08 }}
                  className="flex items-start gap-2.5 rounded-lg border border-black/[0.06] bg-pwc-light/50 p-3"
                >
                  <Icon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-pwc-orange" />
                  <div>
                    <div className="text-[12px] font-semibold leading-snug">{r.t}</div>
                    <p className="mt-0.5 text-[10.5px] leading-relaxed text-pwc-slate/75">{r.d}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </Panel>
      </div>

      <Footnote>
        MeitY (2025), DPDP Rules 2025; EU (2024), Regulation 2024/1689 (AI Act); NIST (2023), AI RMF 1.0;
        ISO/IEC 42001:2023; PwC (2025), PwC's agent OS. Full 11-class human-in-the-loop table at A-08.
        Demonstration mockup — the queue is simulated and resets on reload.
      </Footnote>
    </div>
  );
}
