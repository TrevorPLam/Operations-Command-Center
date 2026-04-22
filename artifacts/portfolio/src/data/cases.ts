export interface CaseStudy {
  id: string;
  slug: string;
  title: string;
  company: string;
  date: string;
  shortDescription: string;
  context: string;
  approach: string;
  implementation: string;
  metrics: { label: string; value: string; trend: 'up' | 'down' | 'neutral' }[];
  capabilitiesUsed: string[];
}

export const cases: CaseStudy[] = [
  {
    id: "cs-1",
    slug: "turnover-reduction-klw",
    title: "Stabilizing the Frontline: Reducing Turnover Below 80%",
    company: "KLW Salon Group",
    date: "2023",
    shortDescription: "A comprehensive overhaul of HR processes that stabilized staffing and improved service consistency.",
    context: "KLW Salon Group was experiencing crippling turnover rates exceeding 120% annually. The constant churn degraded service quality, strained management, and created a reactive, firefighting culture. The mandate was clear: stop the bleeding and build a sustainable people operation.",
    approach: "I initiated a root-cause analysis of exit interviews and 30-60-90 day check-ins. The data revealed that unpredictable schedules, delayed payroll, and unstructured onboarding were the primary drivers of attrition.",
    implementation: "1. Deployed an automated scheduling tool with a 14-day advance notice guarantee. 2. Restructured the payroll reconciliation process to eliminate errors. 3. Designed a 'First 90 Days' enablement program to increase early-tenure success rates.",
    metrics: [
      { label: "Annual Turnover", value: "78%", trend: "down" },
      { label: "Payroll Errors", value: "0%", trend: "down" },
      { label: "Management Time Saved", value: "15 hrs/wk", trend: "up" }
    ],
    capabilitiesUsed: ["hr-payroll", "customer-operations"]
  },
  {
    id: "cs-2",
    slug: "revenue-growth-grandlux",
    title: "Scaling Operations: $1.4M to $1.7M",
    company: "GrandLux CPA",
    date: "2022",
    shortDescription: "Streamlined operational workflows to unblock capacity for 21% YoY growth.",
    context: "GrandLux CPA had hit a growth ceiling. The firm was generating $1.4M annually, but the partners were working 80-hour weeks. The operational infrastructure was not built to scale, leading to bottlenecked document processing and delayed client deliverables.",
    approach: "The solution wasn't hiring more accountants; it was removing administrative friction. I mapped the entire client lifecycle from engagement letter to final deliverable, identifying 14 critical handoff points where momentum stalled.",
    implementation: "Implemented a centralized document management system, standardized the month-end checklist for all associates, and automated the intake of routine client data. This effectively increased the capacity of the existing team by 30%.",
    metrics: [
      { label: "Annual Revenue", value: "$1.7M", trend: "up" },
      { label: "Cycle Time", value: "-25%", trend: "down" },
      { label: "Client Capacity", value: "+30%", trend: "up" }
    ],
    capabilitiesUsed: ["financial-operations", "systems-implementation"]
  },
  {
    id: "cs-3",
    slug: "zero-discrepancy-sonic",
    title: "Zero Cash Discrepancy Standard",
    company: "Sonic Drive-In",
    date: "2021",
    shortDescription: "Engineered a reconciliation protocol that achieved 100% financial accuracy across high-volume drive-thru operations.",
    context: "High-velocity QSR environments are notorious for cash drift. At Sonic Drive-In, daily variances were treated as a cost of doing business. This lack of precision complicated accounting and bred a culture of operational laxity.",
    approach: "I refused to accept variance as an operational norm. I audited the shift-change protocol, identifying vulnerabilities in the till-transfer process and the end-of-day deposit routing.",
    implementation: "Introduced a rigorous blind-drop protocol for mid-shift skims, standardized a 5-minute shift handover checklist, and implemented daily automated variance reporting that triggered immediate managerial review for any discrepancy over $1.00.",
    metrics: [
      { label: "Cash Discrepancy", value: "0.0%", trend: "down" },
      { label: "Shift Change Time", value: "5 mins", trend: "down" },
      { label: "Audit Compliance", value: "100%", trend: "up" }
    ],
    capabilitiesUsed: ["financial-operations", "strategic-planning"]
  }
];
