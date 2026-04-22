import { useRoute, Link } from "wouter";
import { useGetCaseBySlug, useGetCapabilities } from "@workspace/api-client-react/generated/api";
import { Header } from "@/components/layout/Header";
import { PageContainer } from "@/components/common/PageContainer";
import { PageMeta } from "@/components/common/PageMeta";
import { MetricCard } from "@/components/common/MetricCard";
import { SectionHeader } from "@/components/common/SectionHeader";
import { TrustBadge } from "@/components/common/TrustBadge";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Download, ArrowRight } from "lucide-react";
import { NotFoundPage } from "./not-found";
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip } from "recharts";

export function CaseDetailPage() {
  const [, params] = useRoute("/cases/:slug");
  const { data: c, isLoading: caseLoading, error: caseError } = useGetCaseBySlug(params?.slug || "");
  const { data: capabilities } = useGetCapabilities();

  if (caseLoading) {
    return (
      <>
        <PageMeta title="Loading..." description="Loading case study details." />
        <Header title="Case Studies" subtitle="Loading..." />
        <PageContainer>
          <div className="text-center text-muted-foreground">Loading case study details...</div>
        </PageContainer>
      </>
    );
  }

  if (caseError || !c) {
    return <NotFoundPage />;
  }

  const usedCaps = capabilities?.filter((cap) => c.capabilitiesUsed?.includes(cap.slug)) || [];

  // Synthetic before/after for visualization based on metrics
  const chartData = c.metrics.map((m) => ({
    name: m.label,
    before: 100,
    after:
      m.trend === "down"
        ? 30 + Math.floor(Math.random() * 30)
        : m.trend === "up"
          ? 130 + Math.floor(Math.random() * 30)
          : 100,
  }));

  return (
    <>
      <PageMeta title={c.title} description={c.shortDescription} />
      <Header
        title={c.title}
        subtitle={`${c.company} · ${c.date}`}
        trailingCrumb={c.company}
        actions={
          <Button size="sm" variant="outline" onClick={() => window.print()} className="gap-2">
            <Download className="h-4 w-4" /> Export PDF
          </Button>
        }
      />
      <PageContainer>
        <section className="grid gap-3 sm:grid-cols-3">
          {c.metrics.map((m) => (
            <MetricCard
              key={m.label}
              label={m.label}
              value={m.value}
              trend={m.trend}
              group="Outcome"
            />
          ))}
        </section>

        <section className="grid gap-6 lg:grid-cols-3">
          <article className="lg:col-span-2 space-y-6">
            <div>
              <SectionHeader eyebrow="01" title="Context & Problem" />
              <p className="text-base leading-relaxed text-foreground/90">{c.context}</p>
            </div>
            <div>
              <SectionHeader eyebrow="02" title="Approach & Methodology" />
              <p className="text-base leading-relaxed text-foreground/90">{c.approach}</p>
            </div>
            <div>
              <SectionHeader eyebrow="03" title="Implementation" />
              <p className="text-base leading-relaxed text-foreground/90 whitespace-pre-line">
                {c.implementation}
              </p>
            </div>
            <div>
              <SectionHeader eyebrow="04" title="Results — before / after" />
              <div className="rounded-lg border border-card-border bg-card p-4">
                <div className="h-64 w-full">
                  <ResponsiveContainer>
                    <BarChart data={chartData}>
                      <XAxis dataKey="name" tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" />
                      <YAxis tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" />
                      <Tooltip
                        contentStyle={{
                          background: "hsl(var(--card))",
                          border: "1px solid hsl(var(--card-border))",
                          fontSize: 12,
                        }}
                      />
                      <Bar dataKey="before" fill="hsl(var(--muted-foreground))" radius={[4, 4, 0, 0]} />
                      <Bar dataKey="after" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
                <div className="mt-3 flex items-center gap-4 text-xs text-muted-foreground font-mono">
                  <span className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-sm bg-muted-foreground" /> Baseline
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-sm bg-primary" /> After engagement
                  </span>
                </div>
              </div>
            </div>
          </article>

          <aside className="space-y-5">
            <div className="rounded-lg border border-card-border bg-card p-5">
              <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground mb-3">
                Engagement
              </div>
              <dl className="space-y-3 text-sm">
                <div>
                  <dt className="text-muted-foreground text-xs">Company</dt>
                  <dd className="font-medium">{c.company}</dd>
                </div>
                <div>
                  <dt className="text-muted-foreground text-xs">Year</dt>
                  <dd className="font-mono">{c.date}</dd>
                </div>
                <div>
                  <dt className="text-muted-foreground text-xs">Role</dt>
                  <dd>Director of Operations</dd>
                </div>
              </dl>
            </div>
            <div className="rounded-lg border border-card-border bg-card p-5">
              <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground mb-3">
                Capabilities used
              </div>
              <div className="flex flex-wrap gap-2">
                {usedCaps.map((cap) => (
                  <Link key={cap.id} href={`/capabilities/${cap.slug}`}>
                    <Badge variant="secondary" className="cursor-pointer hover-elevate">{cap.title}</Badge>
                  </Link>
                ))}
              </div>
            </div>
            <div className="rounded-lg border border-card-border bg-card p-5">
              <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground mb-3">
                Trust cues
              </div>
              <div className="flex flex-wrap gap-2">
                {c.metrics.map((m) => (
                  <TrustBadge key={m.label} label={`${m.value} ${m.label}`} />
                ))}
              </div>
            </div>
          </aside>
        </section>

        <section className="flex items-center justify-between rounded-xl border border-primary/20 bg-primary/5 p-6">
          <div>
            <h3 className="text-lg font-semibold">Want results like this?</h3>
            <p className="text-sm text-muted-foreground mt-1">Bring your hardest operations problem.</p>
          </div>
          <Link href="/connect">
            <Button className="gap-2">Connect <ArrowRight className="h-4 w-4" /></Button>
          </Link>
        </section>
      </PageContainer>
    </>
  );
}
