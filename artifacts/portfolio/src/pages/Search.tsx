import { Header } from "@/components/layout/Header";
import { PageContainer } from "@/components/common/PageContainer";
import { PageMeta } from "@/components/common/PageMeta";
import { useState, useMemo, useEffect } from "react";
import { Search as SearchIcon } from "lucide-react";
import { Link, useSearch } from "wouter";
import { capabilities } from "@/data/capabilities";
import { cases } from "@/data/cases";
import { learningLogs } from "@/data/learning-logs";
import { projects } from "@/data/projects";
import { playbooks } from "@/data/playbooks";
import { templates } from "@/data/templates";

interface Result {
  type: string;
  title: string;
  snippet: string;
  href: string;
}

function buildIndex(): Result[] {
  return [
    ...capabilities.map((c) => ({ type: "Capability", title: c.title, snippet: c.shortDescription, href: `/capabilities/${c.slug}` })),
    ...cases.map((c) => ({ type: "Case Study", title: c.title, snippet: `${c.company} · ${c.shortDescription}`, href: `/cases/${c.slug}` })),
    ...learningLogs.map((l) => ({ type: "Learning Log", title: l.title, snippet: l.excerpt, href: `/lab/learning-log/${l.slug}` })),
    ...projects.map((p) => ({ type: "Project", title: p.title, snippet: p.overview, href: `/lab/projects/${p.slug}` })),
    ...playbooks.map((p) => ({ type: "Playbook", title: p.title, snippet: p.description, href: `/resources/playbooks/${p.slug}` })),
    ...templates.map((t) => ({ type: "Template", title: t.title, snippet: t.description, href: `/resources/templates/${t.slug}` })),
  ];
}

export function SearchPage() {
  const search = useSearch();
  const initial = new URLSearchParams(search).get("q") || "";
  const [q, setQ] = useState(initial);
  useEffect(() => setQ(initial), [initial]);

  const index = useMemo(buildIndex, []);
  const results = useMemo(() => {
    if (!q.trim()) return [];
    const t = q.toLowerCase();
    return index.filter(
      (r) => r.title.toLowerCase().includes(t) || r.snippet.toLowerCase().includes(t) || r.type.toLowerCase().includes(t)
    );
  }, [q, index]);

  const grouped = useMemo(() => {
    const g: Record<string, Result[]> = {};
    for (const r of results) {
      g[r.type] = g[r.type] || [];
      g[r.type].push(r);
    }
    return g;
  }, [results]);

  return (
    <>
      <PageMeta title="Search" description="Search across capabilities, cases, lab, and resources." />
      <Header title="Search" subtitle="Search across capabilities, case studies, lab notes, and resources." />
      <PageContainer>
        <div className="relative max-w-2xl">
          <SearchIcon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            autoFocus
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search the portfolio..."
            className="w-full rounded-lg border border-border bg-card py-3 pl-10 pr-20 text-base outline-none focus:border-primary focus:ring-1 focus:ring-primary"
          />
          <kbd className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 rounded border border-border bg-muted px-1.5 py-0.5 text-[10px] font-mono text-muted-foreground">
            ⌘K
          </kbd>
        </div>

        {!q.trim() ? (
          <div className="rounded-lg border border-dashed border-border bg-card p-10 text-center text-sm text-muted-foreground">
            Type to search across {index.length} indexed items.
          </div>
        ) : results.length === 0 ? (
          <div className="rounded-lg border border-dashed border-border bg-card p-10 text-center text-sm text-muted-foreground">
            No matches for <span className="font-mono text-foreground">{q}</span>.
          </div>
        ) : (
          <div className="space-y-6">
            {Object.entries(grouped).map(([type, items]) => (
              <section key={type}>
                <h2 className="mb-2 font-mono text-[11px] uppercase tracking-[0.18em] text-primary">
                  {type} <span className="text-muted-foreground">· {items.length}</span>
                </h2>
                <ul className="divide-y divide-card-border rounded-lg border border-card-border bg-card">
                  {items.map((r) => (
                    <li key={r.href}>
                      <Link href={r.href} className="block px-4 py-3 hover-elevate">
                          <div className="font-medium">{r.title}</div>
                          <div className="text-sm text-muted-foreground mt-0.5">{r.snippet}</div>
                        </Link>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        )}
      </PageContainer>
    </>
  );
}
