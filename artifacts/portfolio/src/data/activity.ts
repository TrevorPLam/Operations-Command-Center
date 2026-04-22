export interface Activity {
  id: string;
  date: string;
  type: 'publication' | 'milestone' | 'project' | 'learning';
  title: string;
  description: string;
  link?: string;
}

export const activities: Activity[] = [
  {
    id: "act-1",
    date: "2024-02-15",
    type: "milestone",
    title: "Completed ERP Consolidation Phase 1",
    description: "Successfully mapped 400+ distinct financial workflows across legacy systems."
  },
  {
    id: "act-2",
    date: "2024-01-10",
    type: "publication",
    title: "Published: The Myth of Perfect Data",
    description: "New learning log entry on making decisions with 80% confidence.",
    link: "/lab/learning-log/the-myth-of-perfect-data"
  },
  {
    id: "act-3",
    date: "2023-11-05",
    type: "project",
    title: "Launched Automated Payroll Pipeline",
    description: "Cut processing time by 12 hours per cycle with 99.9% accuracy."
  },
  {
    id: "act-4",
    date: "2023-09-20",
    type: "learning",
    title: "Advanced Airtable Certification",
    description: "Completed certification focusing on relational database design for operations."
  }
];
