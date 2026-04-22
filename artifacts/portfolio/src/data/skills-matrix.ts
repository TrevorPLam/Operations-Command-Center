export interface SkillCategory {
  category: string;
  skills: {
    name: string;
    level: 1 | 2 | 3 | 4 | 5; // 1: Novice, 5: Master
    context: string;
  }[];
}

export const skillsMatrix: SkillCategory[] = [
  {
    category: "Financial Operations",
    skills: [
      { name: "P&L Management", level: 5, context: "Managed multi-unit P&Ls up to $15M annually." },
      { name: "Budget Forecasting", level: 4, context: "Driver-based rolling forecasts and variance analysis." },
      { name: "Reconciliation Automation", level: 5, context: "Designed zero-variance cash management protocols." },
      { name: "Audit Preparation", level: 4, context: "Led external audit data gathering and compliance." }
    ]
  },
  {
    category: "People Operations",
    skills: [
      { name: "Retention Strategy", level: 5, context: "Reduced frontline turnover from 120% to <80%." },
      { name: "Payroll Compliance", level: 5, context: "Multi-state FLSA compliance and wage/hour adherence." },
      { name: "SOP Development", level: 5, context: "Authored 100+ standard operating procedures." },
      { name: "Performance Management", level: 4, context: "Implemented OKR frameworks for leadership teams." }
    ]
  },
  {
    category: "Systems & Process",
    skills: [
      { name: "ERP Implementation", level: 4, context: "Led cross-functional rollouts with zero downtime." },
      { name: "Workflow Mapping", level: 5, context: "Identified and eliminated bottlenecks in service delivery." },
      { name: "Vendor Negotiation", level: 4, context: "Managed RFP processes and negotiated 15%+ savings." }
    ]
  }
];
