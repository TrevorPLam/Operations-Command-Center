import { Header } from "@/components/layout/Header";
import { PageContainer } from "@/components/common/PageContainer";
import { PageMeta } from "@/components/common/PageMeta";
import { useGetLearningLogs } from "@workspace/api-client-react/generated/api";
import { Link } from "wouter";
import { useState, useMemo } from "react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export function LearningLogPage() {
  const { data: learningLogs, isLoading, error } = useGetLearningLogs();
  const allTags = useMemo(
    () => Array.from(new Set(learningLogs?.flatMap((l) => l.tags) || [])).sort(),
    [learningLogs]
  );
  const [active, setActive] = useState<string | null>(null);
  const filtered = active ? learningLogs?.filter((l) => l.tags.includes(active)) : learningLogs;

  if (isLoading) {
    return (
      <>
        <PageMeta title="Learning Log" description="Field notes on operations, leadership, and execution." />
        <Header
          title="Learning Log"
          subtitle="Short essays on operations, leadership, and the small bets that compound."
          trailingCrumb="Learning Log"
        />
        <PageContainer>
          <div className="text-center text-muted-foreground">Loading learning logs...</div>
        </PageContainer>
      </>
    );
  }

  if (error) {
    return (
      <>
        <PageMeta title="Learning Log" description="Field notes on operations, leadership, and execution." />
        <Header
          title="Learning Log"
          subtitle="Short essays on operations, leadership, and the small bets that compound."
          trailingCrumb="Learning Log"
        />
        <PageContainer>
          <div className="text-center text-destructive">Failed to load learning logs. Please try again later.</div>
        </PageContainer>
      </>
    );
  }

  return (
    <>
      <PageMeta title="Learning Log" description="Field notes on operations, leadership, and execution." />
      <Header
        title="Learning Log"
        subtitle="Short essays on operations, leadership, and the small bets that compound."
        trailingCrumb="Learning Log"
      />
      <PageContainer>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setActive(null)}
            className={cn(
              "rounded-full border px-3 py-1 text-xs font-mono transition-colors",
              !active ? "border-primary bg-primary text-primary-foreground" : "border-border text-muted-foreground hover:text-foreground"
            )}
          >
            All
          </button>
          {allTags.map((t) => (
            <button
              key={t}
              onClick={() => setActive(t)}
              className={cn(
                "rounded-full border px-3 py-1 text-xs font-mono transition-colors",
                active === t ? "border-primary bg-primary text-primary-foreground" : "border-border text-muted-foreground hover:text-foreground"
              )}
            >
              {t}
            </button>
          ))}
        </div>

        <ol className="divide-y divide-card-border rounded-lg border border-card-border bg-card">
          {filtered.map((entry) => (
            <li key={entry.id}>
              <Link href={`/lab/learning-log/${entry.slug}`} className="group block px-5 py-4 hover-elevate">
                  <div className="flex items-center justify-between gap-3 mb-1">
                    <span className="font-mono text-[10px] tabular-nums uppercase tracking-wider text-muted-foreground">
                      {entry.date}
                    </span>
                    <div className="flex gap-1.5">
                      {entry.tags.map((t) => (
                        <Badge key={t} variant="secondary" className="text-[10px] font-mono">{t}</Badge>
                      ))}
                    </div>
                  </div>
                  <h3 className="text-base font-semibold leading-snug group-hover:text-primary transition-colors">
                    {entry.title}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground leading-relaxed">
                    {entry.excerpt}
                  </p>
                </Link>
            </li>
          ))}
        </ol>
      </PageContainer>
    </>
  );
}
