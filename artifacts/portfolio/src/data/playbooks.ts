export interface Playbook {
  id: string;
  slug: string;
  title: string;
  description: string;
  type: string;
  readTime: string;
  content: string;
}

export const playbooks: Playbook[] = [
  {
    id: "pb-1",
    slug: "zero-variance-cash-management",
    title: "Zero-Variance Cash Management",
    description: "A step-by-step guide to implementing foolproof cash handling protocols in high-volume retail and restaurant environments.",
    type: "Process Playbook",
    readTime: "12 min",
    content: "## The Problem\nCash drift is often treated as a cost of doing business. It shouldn't be. This playbook outlines the exact procedures we used at Sonic Drive-In to achieve 100% variance accuracy.\n\n## Step 1: The Blind Drop\nMid-shift skims must be conducted blindly. The cashier should not know the expected drawer total when making a drop. This prevents 'managing to the drawer' and forces raw accuracy.\n\n## Step 2: The 5-Minute Handover\nShift changes are vulnerable moments. Implement a strict 5-minute protocol where the outgoing and incoming managers verify the starting till together, dual-signing the log.\n\n## Step 3: Escalation Triggers\nSet absolute thresholds. Any variance over $1.00 requires a documented explanation. Any variance over $5.00 requires a regional manager review within 24 hours."
  },
  {
    id: "pb-2",
    slug: "erp-migration-checklist",
    title: "ERP Migration: The First 90 Days",
    description: "How to survive the most dangerous phase of a systems transition without losing operational continuity.",
    type: "Implementation Playbook",
    readTime: "18 min",
    content: "## The Danger Zone\nThe first 90 days of a new ERP implementation are where most projects fail. User adoption drops, workarounds emerge, and data integrity plummets.\n\n## Rule 1: Parallel Processing\nNever hard-cut an ERP without at least one full financial cycle (month-end close) run in parallel with the legacy system. If the numbers don't match perfectly, you don't cut over.\n\n## Rule 2: Super Users, Not Just Admins\nIdentify a 'Super User' in every department. Train them intensely. They become the frontline defense against adoption friction, answering questions before they become IT tickets.\n\n## Rule 3: The 'No Workaround' Mandate\nIf a process is broken in the new system, fix the system. Do not allow teams to revert to spreadsheets. The moment you allow shadow systems, the ERP loses its single-source-of-truth status."
  }
];
