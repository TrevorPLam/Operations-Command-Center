export interface Project {
  id: string;
  slug: string;
  title: string;
  status: 'Active' | 'Completed';
  date: string;
  overview: string;
  role: string;
  outcomes: string[];
}

export const projects: Project[] = [
  {
    id: "proj-1",
    slug: "erp-consolidation",
    title: "Enterprise ERP Consolidation",
    status: "Active",
    date: "2024 - Present",
    overview: "Migrating three legacy financial systems into a single unified ERP to provide real-time visibility across the portfolio.",
    role: "Chief of Staff / Lead Project Manager",
    outcomes: ["Mapped 400+ distinct financial workflows", "Secured stakeholder alignment across 4 departments", "Targeting Q3 go-live with zero operational downtime"]
  },
  {
    id: "proj-2",
    slug: "automated-payroll-pipeline",
    title: "Automated Payroll Pipeline",
    status: "Completed",
    date: "2023",
    overview: "Rebuilt the manual payroll collection process into an automated, error-resistant pipeline integrating directly with the timeclock software.",
    role: "Operations Lead",
    outcomes: ["Reduced processing time by 12 hours per cycle", "Achieved 99.9% accuracy rate", "Eliminated manual data entry entirely"]
  },
  {
    id: "proj-3",
    slug: "sop-digitization",
    title: "SOP Digitization & Training Hub",
    status: "Completed",
    date: "2022",
    overview: "Moved all paper-based Standard Operating Procedures to an interactive, trackable digital hub for frontline staff.",
    role: "Implementation Lead",
    outcomes: ["Deployed across 15 locations", "Reduced training time for new hires by 20%", "Achieved 100% compliance tracking for core safety protocols"]
  }
];
