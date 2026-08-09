/**
 * StyleVerse Loom OS — demonstration data set.
 * All values are derived from the PwC Challenge 8.0 case exhibits and the
 * StyleVerse Loom submission deck. This file is static mock data: there is no
 * backend, no API and no database anywhere in this project.
 */

export const HEADLINE = {
  revenue: 6440,
  revenueBase: 5600,
  revenueGrowth: 15.0,
  ebitdaPct: 12.93,
  ebitdaPctBase: 9.5,
  ebitdaCr: 833,
  ebitdaCrBase: 532,
  automated: 39.4,
  automationCeiling: 40,
  redeployed: 6058,
  namedRoles: 21,
  layoffs: 0,
  breakEvenMonth: 15,
  investment: 200,
  runRateUplift: 301,
  paybackMonths: 14,
  leakage: 720,
  hoursReleased: 10.9,
};

export const BRANDS = [
  { name: "SpeedStyle", share: 35, revenue: 1960, nps: 35, npsTarget: 48, returns: 28, repeat: 32, queries: 45000, resolution: 72, top: "Size / fit", strategy: "Test-and-repeat; Loom Fit + Response Cells first", posture: "Full autonomy where reversible", color: "#F26B21" },
  { name: "UrbanEdge", share: 30, revenue: 1680, nps: 48, npsTarget: 54, returns: 15, repeat: 38, queries: 18000, resolution: 36, top: "Delivery status", strategy: "Flow + Care Tier-1 deflection", posture: "High, with human escalation", color: "#1F3552" },
  { name: "Maison Luxe", share: 15, revenue: 840, nps: 62, npsTarget: 62, returns: 8, repeat: 45, queries: 5000, resolution: 12, top: "Styling advice", strategy: "Augmentation only; human-authored guarantee", posture: "Advise only; no auto-execute", color: "#0F7B6C" },
  { name: "EcoWeave", share: 12, revenue: 672, nps: 55, npsTarget: 58, returns: 12, repeat: 42, queries: 8000, resolution: 24, top: "Sustainability", strategy: "Loom Bond + traceability, EPR readiness", posture: "High on ops, human on claims", color: "#7A8B3F" },
  { name: "ThreadBasics", share: 8, revenue: 448, nps: 30, npsTarget: 40, returns: 18, repeat: 25, queries: 12000, resolution: 48, top: "Returns / refunds", strategy: "Automate hard, thin augmentation", posture: "Maximum autonomy", color: "#8A6D5C" },
];

export const FUNCTIONS = [
  { fn: "Retail Operations", hc: 10000, routine: 55, judgment: 25, human: 20, capture: 56, fte: 3080, wave: "Wave 1", score: 23, feasibility: 4, readiness: 2.3, fear: 4.3, attrition: 42 },
  { fn: "Marketing & CX", hc: 2500, routine: 40, judgment: 25, human: 35, capture: 65, fte: 650, wave: "Wave 1", score: 19, feasibility: 4, readiness: 3.8, fear: 2.5, attrition: 24 },
  { fn: "Merchandising & Planning", hc: 1200, routine: 50, judgment: 30, human: 20, capture: 65, fte: 390, wave: "Wave 1", score: 18, feasibility: 4, readiness: 3.17, fear: 3.0, attrition: 22 },
  { fn: "Manufacturing & Quality", hc: 11000, routine: 60, judgment: 30, human: 10, capture: 15, fte: 990, wave: "Wave 3", score: 18, feasibility: 2, readiness: 2.03, fear: 4.5, attrition: 36 },
  { fn: "Design & Creative", hc: 1500, routine: 45, judgment: 28, human: 27, capture: 45, fte: 304, wave: "Wave 2", score: 15, feasibility: 3, readiness: 3.93, fear: 2.2, attrition: 18 },
  { fn: "Corporate Functions", hc: 1800, routine: 55, judgment: 30, human: 15, capture: 65, fte: 644, wave: "Wave 0", score: 13, feasibility: 4, readiness: 3.8, fear: 2.0, attrition: 14 },
];

export const PHASING = [
  { wave: "Wave 1 · M0–12", pct: 19.4, fte: 2979, hours: 5.36 },
  { wave: "Wave 2 · M13–24", pct: 36.2, fte: 5563, hours: 10.01 },
  { wave: "Wave 3 · M25–36", pct: 39.4, fte: 6058, hours: 10.9 },
];

export const REVENUE_BRIDGE = [
  { label: "FY24", value: 5600, type: "total" },
  { label: "Offline +2.5%", value: 91, type: "market" },
  { label: "Digital +12%", value: 235, type: "market" },
  { label: "Loom Flow", value: 210, type: "self" },
  { label: "Signal + Cells", value: 84, type: "self" },
  { label: "Loom Floor", value: 73, type: "self" },
  { label: "Loom Fit", value: 99, type: "self" },
  { label: "Loom Bond", value: 72, type: "self" },
  { label: "Intl. expansion", value: 49, type: "self" },
  { label: "SKU drag", value: -73, type: "drag" },
  { label: "FY25", value: 6440, type: "total" },
];

export const EBITDA_BRIDGE = [
  { label: "FY24 · 9.5%", value: 532, type: "total" },
  { label: "Contribution @25%", value: 159, type: "self" },
  { label: "Markdown", value: 114, type: "self" },
  { label: "Cell premium", value: -57, type: "drag" },
  { label: "Returns", value: 100, type: "self" },
  { label: "Service", value: 22, type: "self" },
  { label: "Attrition", value: 36, type: "self" },
  { label: "Avoided hiring", value: 49, type: "self" },
  { label: "Opex", value: -80, type: "drag" },
  { label: "L&C", value: -42, type: "drag" },
  { label: "Run-rate · 12.9%", value: 833, type: "total" },
];

export const CASH_CURVE = [
  { month: "M0", cash: -20 },
  { month: "M3", cash: -78 },
  { month: "M6", cash: -128 },
  { month: "M9", cash: -142 },
  { month: "M12", cash: -82 },
  { month: "M15", cash: 0 },
  { month: "M18", cash: 96 },
  { month: "M24", cash: 330 },
  { month: "M30", cash: 565 },
  { month: "M36", cash: 800 },
];

export const INVESTMENT = [
  { item: "Loom Core · data foundation", value: 46, note: "Lakehouse, CDP, attribute taxonomy, reason-code standard" },
  { item: "Loom Flow · demand & markdown", value: 38, note: "Attribute-level forecasting, allocation, reorder engine" },
  { item: "Loom Floor · store", value: 30, note: "Associate app across 200 stores, demand-miss capture" },
  { item: "Loom Signal · trend", value: 22, note: "Licensed trend feeds, response-cell triggering" },
  { item: "Loom Academy · capability", value: 20, note: "21 role tracks, 12 → 40 learning hours" },
  { item: "Loom Care + Fit", value: 18, note: "Tier-1 deflection, size and fit engine" },
  { item: "Loom Guard · governance", value: 14, note: "Model registry, DPIA, Art. 50 disclosure, assurance" },
  { item: "Change & adoption", value: 8, note: "Sequenced by fear, not only by value" },
  { item: "Contingency", value: 4, note: "Held against the ₹200 Cr Board cap" },
];

export const SCENARIOS = [
  { metric: "Revenue growth", conservative: "+12.0%", base: "+15.0%", aggressive: "+17.0%" },
  { metric: "Run-rate EBITDA", conservative: "12.3%", base: "12.9%", aggressive: "13.6%" },
  { metric: "EBITDA (₹ Cr)", conservative: "791", base: "833", aggressive: "875" },
  { metric: "Cash break-even", conservative: "Month 18", base: "Month 15", aggressive: "Month 12" },
  { metric: "Forecast accuracy", conservative: "74%", base: "78%", aggressive: "80%" },
  { metric: "Wave-1 adoption", conservative: "70%", base: "82%", aggressive: "90%" },
];

export const ROADMAP = [
  {
    id: "foundation",
    phase: "Foundation",
    window: "M0–3",
    wave: "Wave 0 · Corporate",
    progress: 100,
    milestones: [
      "Scorecards re-cut (LMAM + FPST live)",
      "Attribute taxonomy + size-chart harmonisation",
      "Bridge Council stood up",
      "Zero-Layoff letters issued to 28,000",
    ],
    technology: "Data-lakehouse scoping · DPIA + Art. 50 disclosures live",
    workforce: "160 Data Stewards ring-fenced · 800 critical-skill holders retained",
    kpi: "LMAM in appraisals by M6",
  },
  {
    id: "w1pilot",
    phase: "Wave 1 Pilot",
    window: "M3–9",
    wave: "Retail · Mktg & CX · Merch.",
    progress: 100,
    milestones: [
      "Loom Core + CDP live",
      "Flow piloted on SpeedStyle",
      "Floor pilot across 25 stores",
      "Care Tier-1 deflection · Fit on top 500 SKUs",
    ],
    technology: "Lakehouse · CDP · Floor app · Care bot · 3 facilities to Response Cells",
    workforce: "Academy tracks R1–R4, C1–C3, M1–M3, K1–K2 open",
    kpi: "Floor daily use > 80% by M9",
  },
  {
    id: "w1scale",
    phase: "Wave 1 Scale",
    window: "M9–12",
    wave: "Wave 1 scale-out",
    progress: 78,
    milestones: [
      "Flow across brands begins",
      "Reorder ratio building to 15%",
      "Care escalated to Tier-2 summaries",
      "Allocation engine live across 200 stores",
    ],
    technology: "Reorder engine · exception routing",
    workforce: "In-season Response Planner track live",
    kpi: "Reorder ratio 15% · cash break-even M15",
  },
  {
    id: "w2",
    phase: "Wave 2 Begins",
    window: "M12–18",
    wave: "Design & Creative",
    progress: 24,
    milestones: [
      "Floor to all 200 stores",
      "Flow across all five brands",
      "Design wave begins",
      "Corporate business-partner redeployment",
    ],
    technology: "Loom Signal · CLO 3D / Browzwear certification",
    workforce: "Design tracks D1–D3 · concept-to-shelf 14 → 8 wks",
    kpi: "Concept-to-shelf 14 → 8 weeks",
  },
  {
    id: "w2scale",
    phase: "Wave 2 Scale",
    window: "M18–24",
    wave: "Scale + Mfg pilot",
    progress: 0,
    milestones: [
      "Design wave completes",
      "Cells to 30% of fast-lane buy",
      "Creator panel to 250",
      "Manufacturing pilot at 3 facilities · Annex III conformity",
    ],
    technology: "Signal scale · MES pilot · vision tooling",
    workforce: "Fear re-measured before Wave 3",
    kpi: "Manufacturing fear 4.5 → 3.5",
  },
  {
    id: "transfer",
    phase: "Transfer",
    window: "M24–36",
    wave: "Wave 3 · Manufacturing",
    progress: 0,
    milestones: [
      "CoE ownership transfers to StyleVerse",
      "Manufacturing wave scales",
      "DPDP ahead of 13 May 2027",
      "ISO/IEC 42001 certification",
    ],
    technology: "Full stack owned in-house; PwC assurance only",
    workforce: "Redeployment completion = 100%",
    kpi: "ISO cert · redeployment 100%",
  },
];

export const ROLES = [
  { from: "Retail", role: "Customer Advisor", fte: 1850, gap: "Consultative selling, styling, NBA", track: "R1 · 60h", window: "M3–15", done: 92 },
  { from: "Retail", role: "Store Experience Lead", fte: 400, gap: "Event design, community, local marketing", track: "R2 · 80h", window: "M6–18", done: 74 },
  { from: "Retail", role: "Omnichannel Fulfilment", fte: 380, gap: "Inventory logic, exceptions, last-mile", track: "R3 · 45h", window: "M3–12", done: 88 },
  { from: "Retail", role: "Local Market Intel Scout", fte: 250, gap: "Structured observation, signal quality", track: "R4 · 25h", window: "M0–6", done: 100 },
  { from: "Retail", role: "New store openings", fte: 200, gap: "Store-opening playbook, train the trainer", track: "R5 · 70h", window: "M12–36", done: 31 },
  { from: "Merch.", role: "In-season Response Planner", fte: 180, gap: "Signal reading, reorder economics", track: "M1 · 90h", window: "M4–14", done: 81 },
  { from: "Merch.", role: "Assortment Architect", fte: 90, gap: "Taxonomy design, attribute demand", track: "M2 · 70h", window: "M4–14", done: 77 },
  { from: "Merch.", role: "Brand Margin Steward", fte: 60, gap: "Landed-margin, markdown economics", track: "M3 · 60h", window: "M8–18", done: 55 },
  { from: "Merch.", role: "Embedded AI pod", fte: 60, gap: "Model tuning, override analysis", track: "T1 · 160h", window: "M2–12", done: 90 },
  { from: "Mktg", role: "Customer Experience Specialist", fte: 260, gap: "Service recovery, case-summary use", track: "C1 · 55h", window: "M3–12", done: 86 },
  { from: "Mktg", role: "Journey Designer", fte: 150, gap: "Journey design, consent targeting", track: "C2 · 80h", window: "M6–18", done: 63 },
  { from: "Mktg", role: "Creator & Community Manager", fte: 120, gap: "Creator contracting, panel ops", track: "C3 · 50h", window: "M4–14", done: 70 },
  { from: "Mktg", role: "Embedded AI pod", fte: 120, gap: "Model tuning, content governance", track: "T1 · 160h", window: "M2–12", done: 84 },
  { from: "Corp.", role: "Business Partner (FP&A, HRBP)", fte: 300, gap: "Advisory skills, scenario modelling", track: "K1 · 70h", window: "M3–15", done: 72 },
  { from: "Corp.", role: "Data Stewardship", fte: 160, gap: "Data modelling, taxonomy governance", track: "K2 · 90h", window: "M0–12", done: 96 },
  { from: "Corp.", role: "Bridge Council + AI assurance", fte: 85, gap: "Model validation, bias, DPDP, AI Act", track: "T2 · 200h", window: "M1–12", done: 100 },
  { from: "Corp.", role: "Absorbs FY25 growth", fte: 99, gap: "No new hires required", track: "—", window: "Ongoing", done: 100 },
  { from: "Design", role: "Concept Curator", fte: 120, gap: "Prompting, curation, IP hygiene", track: "D1 · 65h", window: "M12–24", done: 18 },
  { from: "Design", role: "Digital Product Creator", fte: 110, gap: "CLO 3D / Browzwear, digital fabric", track: "D2 · 120h", window: "M12–26", done: 14 },
  { from: "Design", role: "Trend Interpreter", fte: 74, gap: "Signal interpretation, false-positive detection", track: "D3 · 50h", window: "M12–22", done: 12 },
  { from: "Mfg.", role: "Quality Engineer", fte: 420, gap: "Statistical QC, root cause, vision", track: "Q1 · 100h", window: "M24–36", done: 0 },
  { from: "Mfg.", role: "Response Cell Operator", fte: 350, gap: "Quick changeover, small-batch flow", track: "Q2 · 90h", window: "M18–30", done: 0 },
  { from: "Mfg.", role: "Line Digitisation Technician", fte: 220, gap: "IoT, MES, sensors", track: "Q3 · 110h", window: "M24–36", done: 0 },
];

export const ARCHETYPES = [
  { name: "Frontline: retail, plant", pop: 21180, hrs: 30, cert: "RASCI / NSDC retail", color: "#F26B21" },
  { name: "Analyst & Planner", pop: 4000, hrs: 80, cert: "Loom Practitioner L1/L2", color: "#1F3552" },
  { name: "Creative: design, content", pop: 1500, hrs: 60, cert: "CLO 3D / Browzwear", color: "#0F7B6C" },
  { name: "People Manager", pop: 1200, hrs: 55, cert: "Internal Leader L1", color: "#8A6D5C" },
  { name: "Executive: ELT, brand heads", pop: 120, hrs: 30, cert: "PwC Responsible AI", color: "#D93954" },
];

export const AUTONOMY_CLASSES = [
  { tier: "Auto-execute", decisions: ["Store replenishment < ₹2L", "Size / fit recommendation", "Tier-1 service response"], control: 1, color: "#0F7B6C" },
  { tier: "Auto-propose, 1-click", decisions: ["In-season reorder ₹2–50L", "Allocation across 200 stores"], control: 2, color: "#7A8B3F" },
  { tier: "AI flags, human confirms each", decisions: ["Batch rejection", "Tier-2/3 service", "Refund > ₹10k"], control: 3, color: "#E0A800" },
  { tier: "Human decides, AI advises", decisions: ["Markdown > 20%", "Buy depth > ₹50L", "Design concept", "Any reskilling decision"], control: 4, color: "#D93954" },
];

export const APPROVALS = [
  { id: "LF-2291", module: "Loom Flow", title: "In-season reorder · SpeedStyle oversized linen shirt", value: "₹38.4 L", tier: "Auto-propose, 1-click", confidence: 0.91, owner: "Response Planner", age: "12 min", risk: "low" },
  { id: "LF-2288", module: "Loom Flow", title: "Markdown depth 24% · UrbanEdge SS-26 knitwear", value: "₹1.9 Cr", tier: "Human decides, AI advises", confidence: 0.68, owner: "Brand Margin Steward", age: "48 min", risk: "high" },
  { id: "LS-0417", module: "Loom Signal", title: "Response Cell activation · pistachio utility set", value: "₹62 L", tier: "Human decides, AI advises", confidence: 0.83, owner: "COO", age: "1 hr", risk: "med" },
  { id: "LG-1102", module: "Loom Guard", title: "Model promotion · Fit engine v4.2 to production", value: "—", tier: "AI flags, human confirms each", confidence: 0.88, owner: "Bridge Council", age: "2 hrs", risk: "med" },
  { id: "LA-0663", module: "Loom Academy", title: "Redeployment shortlist · 42 associates to Advisor track", value: "42 FTE", tier: "Annex III · human decides, may contest", confidence: 0.79, owner: "HRBP", age: "3 hrs", risk: "high" },
  { id: "LC-3390", module: "Loom Care", title: "Refund above ₹10k · ThreadBasics bulk order", value: "₹14,200", tier: "AI flags, human confirms each", confidence: 0.94, owner: "CX Specialist", age: "5 hrs", risk: "low" },
];

export const COMPLIANCE = [
  { name: "DPDP Act + Rules 2025", status: "On track", coverage: 84, deadline: "Full compliance 13 May 2027", detail: "Purpose-bound consent for 18 mn customers · 72-hr breach notice · SDF duties. Exposure up to ₹250 Cr per breach category.", tone: "warn" },
  { name: "EU AI Act · Article 50", status: "Live", coverage: 100, deadline: "Applied 2 Aug 2026", detail: "EU chatbots disclose AI; AI marketing imagery machine-marked. Exposure up to €15 mn / 3% of turnover.", tone: "success" },
  { name: "ISO/IEC 42001", status: "Certification M30", coverage: 61, deadline: "Target Month 30", detail: "AI management system; internal audit programme stood up at M12, stage-1 review at M24.", tone: "neutral" },
  { name: "NIST AI RMF 1.0", status: "Adopted", coverage: 93, deadline: "Internal control spine", detail: "Govern / Map / Measure / Manage adopted as the internal control structure for all 41 production models.", tone: "success" },
];

export const AUDIT_TIMELINE = [
  { time: "09:14", event: "Fit engine v4.2 promoted to production", actor: "Bridge Council", tag: "Model promotion" },
  { time: "08:52", event: "Override logged: planner rejected reorder on EcoWeave linen", actor: "Response Planner", tag: "Override" },
  { time: "08:31", event: "Art. 50 disclosure verified on 3 EU chat surfaces", actor: "Loom Guard", tag: "Disclosure" },
  { time: "07:58", event: "DPIA refreshed · customer segmentation model", actor: "General Counsel", tag: "DPIA" },
  { time: "07:22", event: "Redeployment gate cleared · Wave 1 Retail at 100%", actor: "CHRO", tag: "Wave gate" },
  { time: "06:40", event: "Confidence gate triggered: 0.71 on size L, two sizes offered", actor: "Loom Fit", tag: "Confidence" },
];

export const SIGNALS = [
  { source: "Instagram / Reels", metric: "+412%", label: "'pistachio utility' mentions, 9 days", weight: 0.34, trend: [12, 18, 26, 41, 66, 98, 142, 189, 233] },
  { source: "Search volume · India", metric: "+228%", label: "'olive cargo co-ord set' queries", weight: 0.26, trend: [30, 34, 41, 52, 68, 84, 96, 112, 128] },
  { source: "Licensed trend feed", metric: "Tier 1", label: "Stylumia + EDITED corroboration", weight: 0.22, trend: [20, 24, 30, 38, 47, 58, 71, 83, 94] },
  { source: "Weather · North India", metric: "−4.2°C", label: "Early cool spell, 11 cities", weight: 0.10, trend: [60, 58, 55, 50, 46, 41, 38, 34, 30] },
  { source: "Floor demand-miss", metric: "1,284", label: "Captured in-store, 14 days", weight: 0.08, trend: [40, 55, 70, 96, 128, 168, 214, 260, 318] },
];

export const LAUNCH_STAGES = [
  { stage: "Trend scan", asIs: 3, toBe: 0.5, lever: "AI · Signal" },
  { stage: "Concept & design", asIs: 2, toBe: 1.5, lever: "Partly AI" },
  { stage: "Physical sampling", asIs: 4, toBe: 1.5, lever: "Process · 3D" },
  { stage: "Sequential approvals", asIs: 3, toBe: 0.5, lever: "Governance" },
  { stage: "Production commit", asIs: 2, toBe: 2.0, lever: "No change" },
];

export const FORECAST_SERIES = [
  { week: "W1", actual: 100, legacy: 128, loom: 104 },
  { week: "W2", actual: 118, legacy: 140, loom: 122 },
  { week: "W3", actual: 152, legacy: 148, loom: 158 },
  { week: "W4", actual: 210, legacy: 156, loom: 202 },
  { week: "W5", actual: 268, legacy: 162, loom: 259 },
  { week: "W6", actual: 244, legacy: 168, loom: 251 },
  { week: "W7", actual: 196, legacy: 174, loom: 203 },
  { week: "W8", actual: 148, legacy: 180, loom: 152 },
];

export const HEATMAP_REGIONS = ["North", "West", "South", "East", "Metro NCR", "Tier-2"];
export const HEATMAP_CATEGORIES = ["Co-ord sets", "Linen shirts", "Denim", "Knitwear", "Outerwear", "Basics"];
export const HEATMAP: number[][] = [
  [88, 72, 41, 24, 55, 63],
  [64, 91, 58, 31, 47, 70],
  [39, 55, 77, 18, 29, 82],
  [52, 44, 36, 68, 74, 49],
  [95, 84, 62, 27, 41, 58],
  [46, 61, 70, 22, 33, 88],
];

export const STORE_STOCK = [
  { sku: "SS-4471-B", name: "Oversized linen shirt · Sand", size: "M", store: 0, dc: 34, nearby: "Ambience Gurgaon · 6", eta: "Same day", alt: "SS-4471-C · Ecru, size M · in store" },
  { sku: "SS-2210-A", name: "Pistachio utility co-ord", size: "L", store: 3, dc: 112, nearby: "Select Citywalk · 11", eta: "Same day", alt: "SS-2210-A · size XL · 2 in store" },
  { sku: "UE-8890-K", name: "Cotton twill cargo", size: "32", store: 0, dc: 8, nearby: "DLF Promenade · 4", eta: "48 hrs", alt: "UE-8890-K · size 34 · 5 in store" },
];

export const FLOOR_METRICS = [
  { label: "Lookup time", before: "4.5 min", after: "18 sec", delta: "−93%" },
  { label: "Selling time / shift", before: "3.1 hrs", after: "5.0 hrs", delta: "+1.9 hrs" },
  { label: "Retail attrition", before: "42%", after: "32%", delta: "−10 pts" },
  { label: "Daily active use", before: "—", after: "84%", delta: "target 80%" },
];

export const SIZE_CHART = [
  { size: "S", chest: 96, prob: 0.04 },
  { size: "M", chest: 102, prob: 0.14 },
  { size: "L", chest: 108, prob: 0.71 },
  { size: "XL", chest: 114, prob: 0.11 },
];

export const FIT_METRICS = [
  { label: "First-time fit accuracy", before: 58, after: 72, unit: "%" },
  { label: "Blended return rate", before: 18.4, after: 15.5, unit: "%" },
  { label: "SpeedStyle return rate", before: 28, after: 21, unit: "%" },
  { label: "SpeedStyle NPS", before: 35, after: 48, unit: "" },
];

export const ALERTS = [
  { level: "action", title: "Response Cell decision due", body: "Pistachio utility set · signal strength 0.87 · window closes in 34 hrs.", module: "Loom Signal", time: "12 min" },
  { level: "warn", title: "Override rate at 4.6% in Merchandising", body: "Below the 5% floor. Rubber-stamp risk: review the planner, not the model.", module: "Loom Flow", time: "1 hr" },
  { level: "info", title: "Wave 1 redeployment gate cleared", body: "Retail Operations at 100%. Wave 2 Design may now be released by the Council.", module: "Loom Academy", time: "3 hrs" },
  { level: "info", title: "DPDP consent re-collection at 84%", body: "18 mn customer base · purpose-bound consent ahead of 13 May 2027.", module: "Loom Guard", time: "6 hrs" },
];

export const ADOPTION = [
  { month: "M3", wave1: 22, models: 6 },
  { month: "M6", wave1: 41, models: 14 },
  { month: "M9", wave1: 63, models: 23 },
  { month: "M12", wave1: 74, models: 31 },
  { month: "M15", wave1: 82, models: 41 },
];

export const REGIONS = [
  { name: "North & NCR", stores: 62, x: 34, y: 26, live: 62, fte: 3100, status: "live" },
  { name: "West", stores: 54, x: 24, y: 48, live: 54, fte: 2700, status: "live" },
  { name: "South", stores: 48, x: 33, y: 72, live: 40, fte: 2400, status: "scaling" },
  { name: "East", stores: 36, x: 47, y: 44, live: 28, fte: 1800, status: "scaling" },
  { name: "Europe", stores: 14, x: 62, y: 22, live: 6, fte: 900, status: "pilot" },
  { name: "North America", stores: 12, x: 82, y: 30, live: 0, fte: 700, status: "planned" },
];

export const KPI_BUCKETS = [
  { bucket: "Financial", kpis: [ { k: "LMAM", from: "—", to: "in appraisals M6" }, { k: "Full-price sell-through", from: "58%", to: "72%" }, { k: "Markdown recovery", from: "0%", to: "30%" } ] },
  { bucket: "Operational", kpis: [ { k: "Forecast accuracy (attribute)", from: "62%", to: "78%" }, { k: "Concept-to-shelf", from: "14 wks", to: "6 wks" }, { k: "Unsold rate", from: "26%", to: "19%" } ] },
  { bucket: "Customer", kpis: [ { k: "First-time fit accuracy", from: "58%", to: "72%" }, { k: "Resolution time", from: "48 hrs", to: "12 hrs" }, { k: "SpeedStyle NPS", from: "35", to: "48" } ] },
  { bucket: "Workforce", kpis: [ { k: "Routine task share", from: "54.9%", to: "33.3%" }, { k: "Learning hrs / yr", from: "12", to: "40" }, { k: "Retail attrition", from: "42%", to: "32%" } ] },
  { bucket: "Govern & trust", kpis: [ { k: "Override rate (healthy band)", from: "—", to: "8–15%" }, { k: "Model inventory + DPIA", from: "—", to: "100%" }, { k: "Art. 50 disclosure", from: "—", to: "100%" } ] },
];

export const RACI = [
  { workstream: "Loom Core (data spine)", ceo: "I", coo: "C", cio: "A", chro: "I", cmo: "C", cmerch: "R" },
  { workstream: "Loom Flow (demand & markdown)", ceo: "I", coo: "C", cio: "C", chro: "I", cmo: "I", cmerch: "A" },
  { workstream: "Response Cells (short runs)", ceo: "C", coo: "A", cio: "I", chro: "I", cmo: "I", cmerch: "R" },
  { workstream: "Loom Academy (capability)", ceo: "I", coo: "C", cio: "C", chro: "A", cmo: "I", cmerch: "C" },
  { workstream: "Loom Bridge (decision rights)", ceo: "A", coo: "R", cio: "C", chro: "C", cmo: "C", cmerch: "C" },
  { workstream: "Loom Guard (AI governance)", ceo: "A", coo: "C", cio: "R", chro: "C", cmo: "C", cmerch: "I" },
  { workstream: "Data Stewardship (taxonomy)", ceo: "I", coo: "I", cio: "A", chro: "I", cmo: "C", cmerch: "R" },
];

export const RISKS = [
  { area: "Loom Core", risk: "Attribute taxonomy slips past M9; every downstream module stalls", li: "H / H", mitigation: "160 Data Stewards ring-fenced from M0; taxonomy is a wave gate", owner: "CoE Lead", ews: "% of 8,000 SKUs tagged", ewsValue: 78 },
  { area: "Loom Flow", risk: "Planners rubber-stamp; accountability laundered", li: "M / H", mitigation: "Override-rate floor of 5%; below it, review the planner not the model", owner: "Bridge Council", ews: "Override rate", ewsValue: 46 },
  { area: "Response Cells", risk: "Short-run unit cost exceeds 18%; the trade inverts", li: "M / H", mitigation: "Start at 15% of fast-lane buy; stage-gate expansion on realised cost", owner: "COO", ews: "Actual vs assumed premium", ewsValue: 62 },
  { area: "Loom Floor", risk: "Adoption collapses by week 6, as reported programmes do", li: "H / M", mitigation: "Demand-miss trigger only; 15-sec voice capture; visible loop-closure", owner: "Retail Head", ews: "Daily active use", ewsValue: 84 },
  { area: "Zero-Layoff", risk: "A wave starts before roles are named; commitment breaks publicly", li: "L / VH", mitigation: "Named-destination rule as deployment gate; 100% before next wave", owner: "CHRO", ews: "Redeployment completion", ewsValue: 100 },
  { area: "Governance", risk: "DPDP or Art. 50 deadline missed", li: "L / VH", mitigation: "Loom Guard funded from M0; compliance is a wave gate", owner: "General Counsel", ews: "Model inventory coverage", ewsValue: 93 },
];

export const RED_LINES = [
  { id: "R1", name: "Zero-Layoff", design: "Named-destination rule as a deployment gate. All 6,058 map to 21 named roles." },
  { id: "R2", name: "Augment, not replace", design: "No decision touching a role or a creative signature ever auto-executes." },
  { id: "R3", name: "₹200 Cr cap", design: "Allocation sums to exactly ₹200 Cr including ₹4 Cr contingency." },
  { id: "R4", name: "Up to 40% routine", design: "Audit reaches 39.4% by M36, under the ceiling; phased 19.4 / 36.2 / 39.4%." },
  { id: "R5", name: "Manufacturing deferred", design: "Wave 3. Gated out on feasibility 2.0; our matrix corroborates the CEO." },
  { id: "R6", name: "Creative human-led", design: "GenAI confined to the input layer; Maison Luxe human-authored guarantee." },
];
