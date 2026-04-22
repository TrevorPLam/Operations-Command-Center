export interface Template {
  id: string;
  slug: string;
  title: string;
  description: string;
  format: 'Excel' | 'Notion' | 'PDF' | 'Word';
  fileSize: string;
  downloadUrl: string;
}

export const templates: Template[] = [
  {
    id: "tpl-1",
    slug: "month-end-close-checklist",
    title: "Accelerated Month-End Close Checklist",
    description: "A comprehensive day-by-day task tracker designed to compress a 10-day close into 5 days.",
    format: "Excel",
    fileSize: "45 KB",
    downloadUrl: "#"
  },
  {
    id: "tpl-2",
    slug: "frontline-onboarding-schedule",
    title: "First 72 Hours: Frontline Onboarding",
    description: "An hour-by-hour schedule for new retail/restaurant hires to ensure maximum retention.",
    format: "Notion",
    fileSize: "Link",
    downloadUrl: "#"
  },
  {
    id: "tpl-3",
    slug: "vendor-evaluation-matrix",
    title: "Software Vendor Evaluation Matrix",
    description: "An objective scoring system for comparing SaaS vendors based on operational fit, not just features.",
    format: "Excel",
    fileSize: "82 KB",
    downloadUrl: "#"
  }
];
