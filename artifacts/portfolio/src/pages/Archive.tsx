import { Header } from "@/components/layout/Header";
import { PageContainer } from "@/components/common/PageContainer";
import { PageMeta } from "@/components/common/PageMeta";
import { useMemo, useState } from "react";
import { cases } from "@/data/cases";
import { learningLogs } from "@/data/learning-logs";
import { projects } from "@/data/projects";
import { Link } from "wouter";
import { cn } from "@/lib/utils";

interface Item {
  type: "Case" | "Learning" | "Project";
  date: string;
  title: string;
  href: string;
}

const TYPES: Item["type"][] = ["Case", "Learning", "Project"];

function buildItems(): Item[] {
  const items: Item[] = [
    ...cases.map((c) => ({ type: "Case" as const, date: `${c.date}-12-31`, title: c.title, href: `/cases/${c.slug}` })),
    ...learningLogs.map((l) => ({ type: "Learning" as const, date: l.date, title: l.title, href: `/lab/learning-log/${l.slug}` })),
    ...projects.map((p) => ({ type: "Project" as const, date: `${p.date.slice(0, 4)}-06-15`, title: p.title, href: `/lab/projects/${p.slug}` })),
  ];
  return items.sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function ArchivePage() {
  const items = useMemo(buildItems, []);
  const [filter, setFilter] = useState<Item["type"] | "All">("All");
  const filtered = filter === "All" ? items : items.filter((i) => i.type === filter);

  // Group by year
  const byYear = useMemo(() => {
    const g: Record<string, Item[]> = {};
    for (const it of filtered) {
      const y = it.date.slice(0, 4);
      g[y] = g[y] || [];
      g[y].push(it);
    }
    return g;
  }, [filtered]);

  return (
    <>
      <PageMeta title="Archive" description="Chronological index of cases, learning logs, and projects." />
      <Header title="Archive" subtitle="Everything published, in chronological order." />
      <PageContainer>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setFilter("All")}
            className={cn(
              "rounded-full border px-3 py-1 text-xs font-mono",
              filter === "All" ? "border-primary bg-primary text-primary-foreground" : "border-border text-muted-foreground hover:text-foreground"
            )}
          >
            All
          </button>
          {TYPES.map((t) => (
            <button
              key={t}
              onClick={() => setFilter(t)}
              className={cn(
                "rounded-full border px-3 py-1 text-xs font-mono",
                filter === t ? "border-primary bg-primary text-primary-foreground" : "border-border text-muted-foreground hover:text-foreground"
              )}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="space-y-8">
          {Object.entries(byYear).map(([year, items]) => (
            <section key={year}>
              <div className="mb-2 flex items-baseline gap-3">
                <h2 className="font-mono text-2xl font-semibold tabular-nums">{year}</h2>
                <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  {items.length} entries
                </span>
              </div>
              <ol className="divide-y divide-card-border rounded-lg border border-card-border bg-card">
                {items.map((it) => (
                  <li key={it.href}>
                    <Link href={it.href} className="grid grid-cols-[80px_90px_1fr] items-center gap-3 px-4 py-3 hover-elevate">
                        <span className="font-mono text-xs tabular-nums text-muted-foreground">{it.date}</span>
                        <span className="font-mono text-[10px] uppercase tracking-wider text-primary">{it.type}</span>
                        <span className="font-medium truncate">{it.title}</span>
                      </Link>
                  </li>
                ))}
              </ol>
            </section>
          ))}
        </div>
      </PageContainer>
    </>
  );
}
