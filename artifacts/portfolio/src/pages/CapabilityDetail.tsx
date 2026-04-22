import { useRoute, Link } from "wouter";
import { useGetCapabilityBySlug, useGetCases } from "@workspace/api-client-react/generated/api";
import { Header } from "@/components/layout/Header";
import { PageContainer } from "@/components/common/PageContainer";
import { PageMeta } from "@/components/common/PageMeta";
import { MetricCard } from "@/components/common/MetricCard";
import { SectionHeader } from "@/components/common/SectionHeader";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Mail } from "lucide-react";
import { NotFoundPage } from "./not-found";

export function CapabilityDetailPage() {
  const [, params] = useRoute("/capabilities/:slug");
  const { data: cap, isLoading: capLoading, error: capError } = useGetCapabilityBySlug(params?.slug || "");
  const { data: cases } = useGetCases();

  if (capLoading) {
    return (
      <>
        <PageMeta title="Loading..." description="Loading capability details." />
        <Header title="Capabilities" subtitle="Loading..." />
        <PageContainer>
          <div className="text-center text-muted-foreground">Loading capability details...</div>
        </PageContainer>
      </>
    );
  }

  if (capError || !cap) {
    return <NotFoundPage />;
  }

  const related = cases?.filter((c) => c.capabilitiesUsed?.includes(cap.slug)) || [];

  return (
    <>
      <PageMeta title={cap.title} description={cap.shortDescription} />
      <Header
        title={cap.title}
        subtitle={cap.shortDescription}
        trailingCrumb={cap.title}
        actions={
          <Link href="/connect">
            <Button size="sm" variant="default" className="gap-2">
              <Mail className="h-4 w-4" /> Discuss
            </Button>
          </Link>
        }
      />
      <PageContainer>
        <section className="grid gap-3 sm:grid-cols-3">
          {cap.kpis.map((k) => (
            <MetricCard key={k.label} label={k.label} value={k.value} />
          ))}
        </section>

        <section>
          <SectionHeader eyebrow="Philosophy" title="Approach" />
          <div className="rounded-lg border border-card-border bg-card p-6 max-w-3xl">
            <p className="text-base leading-relaxed text-foreground/90">{cap.overview}</p>
          </div>
        </section>

        <section>
          <SectionHeader eyebrow="Toolkit" title="Related skills" />
          <div className="flex flex-wrap gap-2">
            {cap.relatedSkills.map((s) => (
              <Badge key={s} variant="secondary" className="font-mono text-xs">
                {s}
              </Badge>
            ))}
          </div>
        </section>

        {related.length > 0 && (
          <section>
            <SectionHeader eyebrow="Proof" title="Related case studies" />
            <div className="grid gap-3 md:grid-cols-2">
              {related.map((c) => (
                <Link key={c.id} href={`/cases/${c.slug}`} className="group block rounded-lg border border-card-border bg-card p-5 hover-elevate">
                    <div className="font-mono text-[10px] uppercase tracking-wider text-primary mb-1.5">
                      {c.company}
                    </div>
                    <h3 className="text-base font-semibold leading-tight">{c.title}</h3>
                    <div className="mt-3 flex items-center gap-3">
                      {c.metrics.slice(0, 2).map((m) => (
                        <div key={m.label}>
                          <div className="font-mono text-lg font-semibold tabular-nums">{m.value}</div>
                          <div className="text-[10px] uppercase tracking-wider text-muted-foreground">{m.label}</div>
                        </div>
                      ))}
                    </div>
                    <div className="mt-4 flex items-center text-xs font-mono text-primary">
                      Read case <ArrowRight className="ml-1 h-3 w-3 transition-transform group-hover:translate-x-1" />
                    </div>
                  </Link>
              ))}
            </div>
          </section>
        )}

        <section className="rounded-xl border border-primary/20 bg-primary/5 p-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="text-lg font-semibold">Have a {cap.title.toLowerCase()} challenge?</h3>
              <p className="text-sm text-muted-foreground mt-1">
                Send a brief note. I respond within 48 hours.
              </p>
            </div>
            <Link href="/connect">
              <Button className="gap-2">Discuss this <ArrowRight className="h-4 w-4" /></Button>
            </Link>
          </div>
        </section>
      </PageContainer>
    </>
  );
}
