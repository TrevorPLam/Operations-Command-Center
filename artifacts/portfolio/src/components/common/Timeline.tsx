interface TimelineItem {
  year: string;
  title: string;
  org: string;
  description: string;
}

const ITEMS: TimelineItem[] = [
  {
    year: "2024 — Present",
    title: "Chief of Staff",
    org: "Confidential PE-backed Holdings",
    description: "Operating system for a multi-entity portfolio. Leading ERP consolidation and operating cadence.",
  },
  {
    year: "2022 — 2024",
    title: "Director of Operations",
    org: "GrandLux CPA",
    description: "Scaled firm from $1.4M to $1.7M ARR through workflow redesign and capacity expansion.",
  },
  {
    year: "2020 — 2022",
    title: "Operations Manager",
    org: "KLW Salon Group",
    description: "Reduced frontline turnover from 120% to under 80% in 18 months.",
  },
  {
    year: "2017 — 2020",
    title: "General Manager",
    org: "Sonic Drive-In",
    description: "Multi-unit oversight; achieved zero-variance cash protocol across the region.",
  },
];

export function Timeline() {
  return (
    <ol className="relative border-l border-border pl-6 space-y-6">
      {ITEMS.map((it, i) => (
        <li key={i} className="relative">
          <span className="absolute -left-[29px] top-1.5 flex h-3 w-3 items-center justify-center rounded-full border-2 border-primary bg-background">
            <span className="h-1 w-1 rounded-full bg-primary" />
          </span>
          <div className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
            {it.year}
          </div>
          <div className="mt-1 text-base font-semibold">{it.title}</div>
          <div className="text-sm text-primary">{it.org}</div>
          <p className="mt-1 text-sm text-muted-foreground leading-relaxed">{it.description}</p>
        </li>
      ))}
    </ol>
  );
}
