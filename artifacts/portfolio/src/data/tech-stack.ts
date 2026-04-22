export interface TechStackCategory {
  category: string;
  items: {
    name: string;
    proficiency: 'Expert' | 'Advanced' | 'Proficient';
    years: number;
    description: string;
  }[];
}

export const techStack: TechStackCategory[] = [
  {
    category: "Financial Systems & ERP",
    items: [
      { name: "NetSuite", proficiency: "Advanced", years: 4, description: "Implementation and multi-entity consolidation" },
      { name: "QuickBooks Online", proficiency: "Expert", years: 7, description: "Complex chart of accounts design and automation" },
      { name: "Sage Intacct", proficiency: "Proficient", years: 3, description: "Reporting and dashboard configuration" }
    ]
  },
  {
    category: "HRIS & Payroll",
    items: [
      { name: "Gusto", proficiency: "Expert", years: 5, description: "Full lifecycle management and integrations" },
      { name: "ADP Workforce Now", proficiency: "Advanced", years: 4, description: "Custom reporting and benefits administration" },
      { name: "Rippling", proficiency: "Advanced", years: 3, description: "Onboarding automation and device management" }
    ]
  },
  {
    category: "Operations & POS",
    items: [
      { name: "Toast POS", proficiency: "Expert", years: 5, description: "Enterprise rollout and menu engineering" },
      { name: "Square", proficiency: "Advanced", years: 4, description: "Multi-location management and API integration" },
      { name: "7shifts", proficiency: "Expert", years: 4, description: "Labor compliance and scheduling optimization" }
    ]
  },
  {
    category: "Data & BI",
    items: [
      { name: "Tableau", proficiency: "Proficient", years: 2, description: "Operational dashboard design" },
      { name: "Excel / Google Sheets", proficiency: "Expert", years: 10, description: "Advanced modeling, PowerQuery, macros" },
      { name: "Airtable", proficiency: "Advanced", years: 4, description: "Relational database design for operations" }
    ]
  }
];
