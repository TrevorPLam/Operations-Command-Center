export interface Capability {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  overview: string;
  icon: string;
  kpis: { label: string; value: string }[];
  relatedSkills: string[];
}

export const capabilities: Capability[] = [
  {
    id: "cap-1",
    slug: "financial-operations",
    title: "Financial Operations",
    shortDescription: "Streamlining financial workflows to eliminate discrepancies and accelerate reporting.",
    overview: "At the core of any stable business is a bulletproof financial operation. I've designed systems that handle high-volume transactions with zero tolerance for error, reducing month-end close times and ensuring 100% compliance across multi-unit operations.",
    icon: "LineChart",
    kpis: [
      { label: "Discrepancy Rate", value: "0.0%" },
      { label: "Close Acceleration", value: "3 Days" },
      { label: "Revenue Managed", value: "$1.7M" }
    ],
    relatedSkills: ["P&L Management", "Reconciliation", "Budgeting", "Forecasting", "Audit"]
  },
  {
    id: "cap-2",
    slug: "hr-payroll",
    title: "HR & Payroll",
    shortDescription: "Designing scalable people operations and automated payroll systems.",
    overview: "People operations should run quietly in the background, not act as a daily crisis. I specialize in standardizing onboarding, stabilizing payroll processing, and implementing retention strategies that significantly reduce turnover in high-churn environments.",
    icon: "Users",
    kpis: [
      { label: "Turnover Target", value: "<80%" },
      { label: "Payroll Accuracy", value: "99.9%" },
      { label: "Onboarding Time", value: "-40%" }
    ],
    relatedSkills: ["Payroll Processing", "Compliance", "Retention Strategy", "Benefit Administration"]
  },
  {
    id: "cap-3",
    slug: "systems-implementation",
    title: "Systems Implementation",
    shortDescription: "Deploying enterprise-grade software to replace fragile manual processes.",
    overview: "I bridge the gap between technical requirements and operational reality. Whether rolling out a new POS system across 20 locations or migrating from legacy payroll, I ensure zero downtime during cutovers and 100% user adoption post-launch.",
    icon: "Server",
    kpis: [
      { label: "Migration Downtime", value: "0 hrs" },
      { label: "System Adoption", value: "100%" },
      { label: "Manual Hrs Saved", value: "200/mo" }
    ],
    relatedSkills: ["POS Systems", "ERP Migration", "Vendor Management", "Training & Enablement"]
  },
  {
    id: "cap-4",
    slug: "customer-operations",
    title: "Customer Operations",
    shortDescription: "Optimizing the service delivery pipeline for speed and satisfaction.",
    overview: "Customer experience is a math problem waiting to be solved. By measuring cycle times, analyzing bottlenecks, and redesigning standard operating procedures, I create environments where frontline staff can deliver exceptional service predictably.",
    icon: "Activity",
    kpis: [
      { label: "Cycle Time Reduction", value: "15%" },
      { label: "CSAT Improvement", value: "+22 pts" },
      { label: "SLA Compliance", value: "98%" }
    ],
    relatedSkills: ["SOP Design", "Cycle Time Analysis", "Quality Assurance", "Service Delivery"]
  },
  {
    id: "cap-5",
    slug: "strategic-planning",
    title: "Strategic Planning",
    shortDescription: "Translating executive vision into measurable operational realities.",
    overview: "As a Chief of Staff, my role is to ensure that strategy doesn't die in the boardroom. I build the tracking mechanisms, establish the cadence of accountability, and run the operating system of the leadership team.",
    icon: "Target",
    kpis: [
      { label: "OKRs Tracked", value: "50+" },
      { label: "Strategic Initiatives", value: "12" },
      { label: "Execution Rate", value: "92%" }
    ],
    relatedSkills: ["OKR Framework", "Cross-functional Leadership", "Board Reporting", "Resource Allocation"]
  }
];
