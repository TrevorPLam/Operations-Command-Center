export interface LearningLogEntry {
  id: string;
  slug: string;
  title: string;
  date: string;
  tags: string[];
  excerpt: string;
  content: string;
}

export const learningLogs: LearningLogEntry[] = [
  {
    id: "log-1",
    slug: "the-myth-of-perfect-data",
    title: "The Myth of Perfect Data in Operations",
    date: "2023-11-12",
    tags: ["Metrics", "Decision Making"],
    excerpt: "Waiting for perfect data is the enemy of operational momentum. How to make decisions with 80% confidence.",
    content: "In operations, we love data. But there is a dangerous trap in waiting for perfect visibility before making a change. In my experience across QSR and professional services, you rarely get 100% clean data. You have to learn to synthesize the 80% you have, combine it with frontline intuition, and act. The remaining 20% of clarity comes from observing the results of your action."
  },
  {
    id: "log-2",
    slug: "onboarding-as-retention",
    title: "Onboarding is Your Best Retention Tool",
    date: "2023-08-04",
    tags: ["HR", "Culture"],
    excerpt: "If you want to fix turnover, look at your first 72 hours. Why onboarding is a strategic priority, not an administrative task.",
    content: "When we drove turnover below 80% at KLW, the biggest lever wasn't compensation—it was the first three days on the job. Employees who feel competent and cared for early on are exponentially more likely to stay. We shifted onboarding from a paperwork exercise to an active enablement process. Operations leaders must own onboarding; HR can facilitate it, but Ops must drive it."
  },
  {
    id: "log-3",
    slug: "boring-is-profitable",
    title: "Boring Operations are Profitable Operations",
    date: "2023-05-21",
    tags: ["Strategy", "Execution"],
    excerpt: "Excitement in operations usually means something is broken. Why predictability is the ultimate goal.",
    content: "A 'hero culture' where managers are constantly saving the day is a symptom of failed systems. The best operations I've built are remarkably boring on a day-to-day basis. The systems hum, the schedules hold, and the reconciliation balances perfectly. Aiming for 'boring' means you are eliminating the friction that costs money and burns out teams."
  },
  {
    id: "log-4",
    slug: "systems-migration-checklist",
    title: "The Zero-Downtime Systems Migration",
    date: "2023-02-10",
    tags: ["Systems", "Playbook"],
    excerpt: "A post-mortem on a recent POS migration and the three non-negotiable rules for switching core software.",
    content: "You cannot change the engine while the car is driving without a flawless plan. When migrating core systems: 1) Run parallel for at least one full cycle (month-end, payroll period). 2) Train the trainers, not just the users. 3) Over-communicate the 'why' before you explain the 'how'."
  }
];
