import { Header } from "@/components/layout/Header";
import { PageContainer } from "@/components/common/PageContainer";
import { PageMeta } from "@/components/common/PageMeta";
import { useGetCases } from "@workspace/api-client-react/generated/api";
import { Link } from "wouter";
import { useState } from "react";
import { ArrowRight, Grid3x3, List } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function CasesPage() {
  const [view, setView] = useState<"cards" | "table">("cards");
  const { data: cases, isLoading, error } = useGetCases();

  if (isLoading) {
    return (
      <>
        <PageMeta title="Case Studies" description="Operational transformation stories with measurable outcomes." />
        <Header
          title="Case Studies"
          subtitle="Deep-dive operational transformations. Real companies, real metrics, real before-and-after."
        />
        <PageContainer>
          <div className="text-center text-muted-foreground">Loading case studies...</div>
        </PageContainer>
      </>
    );
  }

  if (error) {
    return (
      <>
        <PageMeta title="Case Studies" description="Operational transformation stories with measurable outcomes." />
        <Header
          title="Case Studies"
          subtitle="Deep-dive operational transformations. Real companies, real metrics, real before-and-after."
        />
        <PageContainer>
          <div className="text-center text-destructive">Failed to load case studies. Please try again later.</div>
        </PageContainer>
      </>
    );
  }

  return (
    <>
      <PageMeta title="Case Studies" description="Operational transformation stories with measurable outcomes." />
      <Header
        title="Case Studies"
        subtitle="Deep-dive operational transformations. Real companies, real metrics, real before-and-after."
        actions={
          <div className="inline-flex items-center rounded-md border border-border p-0.5">
            <button
              onClick={() => setView("cards")}
              className={cn("inline-flex items-center gap-1 rounded-sm px-2 py-1 text-xs", view === "cards" ? "bg-secondary text-foreground" : "text-muted-foreground")}
              aria-pressed={view === "cards"}
            >
              <Grid3x3 className="h-3.5 w-3.5" /> Cards
            </button>
            <button
              onClick={() => setView("table")}
              className={cn("inline-flex items-center gap-1 rounded-sm px-2 py-1 text-xs", view === "table" ? "bg-secondary text-foreground" : "text-muted-foreground")}
              aria-pressed={view === "table"}
            >
              <List className="h-3.5 w-3.5" /> Table
            </button>
          </div>
        }
      />
      <PageContainer>
        {view === "cards" ? (
          <div className="grid gap-4 md:grid-cols-2">
            {cases?.map((c) => (
              <Link key={c.id} href={`/cases/${c.slug}`} className="group block rounded-lg border border-card-border bg-card p-6 hover-elevate">
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-primary">
                      {c.company}
                    </span>
                    <span className="font-mono text-[10px] text-muted-foreground tabular-nums">{c.date}</span>
                  </div>
                  <h3 className="text-lg font-semibold leading-snug">{c.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                    {c.shortDescription}
                  </p>
                  <div className="mt-5 grid grid-cols-3 gap-3 border-t border-card-border pt-4">
                    {c.metrics.map((m) => (
                      <div key={m.label}>
                        <div className="font-mono text-xl font-semibold tabular-nums">{m.value}</div>
                        <div className="text-[10px] uppercase tracking-wider text-muted-foreground mt-0.5">{m.label}</div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 inline-flex items-center text-xs font-mono text-primary">
                    Read full case <ArrowRight className="ml-1 h-3 w-3 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
            ))}
          </div>
        ) : (
          <div className="overflow-hidden rounded-lg border border-card-border bg-card">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-card-border bg-muted/50 text-left">
                  <th className="px-4 py-2.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Company</th>
                  <th className="px-4 py-2.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Engagement</th>
                  <th className="px-4 py-2.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Headline metric</th>
                  <th className="px-4 py-2.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Year</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {cases?.map((c) => (
                  <tr key={c.id} className="border-b border-card-border last:border-0 hover:bg-muted/30">
                    <td className="px-4 py-3 font-medium">{c.company}</td>
                    <td className="px-4 py-3 text-muted-foreground">{c.title}</td>
                    <td className="px-4 py-3 font-mono tabular-nums">{c.metrics[0]?.value} <span className="text-muted-foreground text-xs">{c.metrics[0]?.label}</span></td>
                    <td className="px-4 py-3 font-mono text-muted-foreground tabular-nums">{c.date}</td>
                    <td className="px-4 py-3 text-right">
                      <Link href={`/cases/${c.slug}`}>
                        <Button variant="ghost" size="sm" className="gap-1">View <ArrowRight className="h-3 w-3" /></Button>
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </PageContainer>
    </>
  );
}
