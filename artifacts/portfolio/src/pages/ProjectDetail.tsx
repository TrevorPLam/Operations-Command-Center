import { useRoute } from "wouter";
import { useGetProjectBySlug } from "@workspace/api-client-react/generated/api";
import { Header } from "@/components/layout/Header";
import { PageContainer } from "@/components/common/PageContainer";
import { PageMeta } from "@/components/common/PageMeta";
import { SectionHeader } from "@/components/common/SectionHeader";
import { CheckCircle2 } from "lucide-react";
import { NotFoundPage } from "./not-found";

export function ProjectDetailPage() {
  const [, params] = useRoute("/lab/projects/:slug");
  const { data: p, isLoading, error } = useGetProjectBySlug(params?.slug || "");

  if (isLoading) {
    return (
      <>
        <PageMeta title="Loading..." description="Loading project details." />
        <Header title="Projects" subtitle="Loading..." />
        <PageContainer>
          <div className="text-center text-muted-foreground">Loading project details...</div>
        </PageContainer>
      </>
    );
  }

  if (error || !p) {
    return <NotFoundPage />;
  }

  return (
    <>
      <PageMeta title={p.title} description={p.overview} />
      <Header
        title={p.title}
        subtitle={p.overview}
        trailingCrumb={p.title}
      />
      <PageContainer>
        <div className="grid gap-6 lg:grid-cols-3">
          <article className="lg:col-span-2 space-y-6">
            <div>
              <SectionHeader eyebrow="Overview" title="What this is" />
              <p className="text-base leading-relaxed text-foreground/90">{p.overview}</p>
            </div>
            <div>
              <SectionHeader eyebrow="Outcomes" title="What it delivered" />
              <ul className="space-y-2">
                {p.outcomes.map((o, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span className="text-sm text-foreground/90 leading-relaxed">{o}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
          <aside className="space-y-3">
            <div className="rounded-lg border border-card-border bg-card p-5 text-sm space-y-3">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Status</div>
                <div className="font-medium mt-1">{p.status}</div>
              </div>
              <div>
                <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Timeline</div>
                <div className="font-mono mt-1">{p.date}</div>
              </div>
              <div>
                <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Role</div>
                <div className="mt-1">{p.role}</div>
              </div>
            </div>
          </aside>
        </div>
      </PageContainer>
    </>
  );
}
