import { Header } from "@/components/layout/Header";
import { PageContainer } from "@/components/common/PageContainer";
import { PageMeta } from "@/components/common/PageMeta";
import { useGetProjects } from "@workspace/api-client-react/generated/api";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export function ProjectsPage() {
  const { data: projects, isLoading, error } = useGetProjects();

  if (isLoading) {
    return (
      <>
        <PageMeta title="Projects" description="Active and completed operational builds." />
        <Header
          title="Projects"
          subtitle="Active builds and shipped work — both client engagements and personal experiments."
          trailingCrumb="Projects"
        />
        <PageContainer>
          <div className="text-center text-muted-foreground">Loading projects...</div>
        </PageContainer>
      </>
    );
  }

  if (error) {
    return (
      <>
        <PageMeta title="Projects" description="Active and completed operational builds." />
        <Header
          title="Projects"
          subtitle="Active builds and shipped work — both client engagements and personal experiments."
          trailingCrumb="Projects"
        />
        <PageContainer>
          <div className="text-center text-destructive">Failed to load projects. Please try again later.</div>
        </PageContainer>
      </>
    );
  }

  return (
    <>
      <PageMeta title="Projects" description="Active and completed operational builds." />
      <Header
        title="Projects"
        subtitle="Active builds and shipped work — both client engagements and personal experiments."
        trailingCrumb="Projects"
      />
      <PageContainer>
        <div className="grid gap-4 md:grid-cols-2">
          {projects?.map((p) => (
            <Link key={p.id} href={`/lab/projects/${p.slug}`} className="group block rounded-lg border border-card-border bg-card p-6 hover-elevate">
                <div className="flex items-center justify-between mb-3">
                  <span
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[10px] font-mono uppercase tracking-wider",
                      p.status === "Active"
                        ? "bg-emerald-500/10 text-emerald-500"
                        : "bg-muted text-muted-foreground"
                    )}
                  >
                    <span className={cn("h-1.5 w-1.5 rounded-full", p.status === "Active" ? "bg-emerald-500" : "bg-muted-foreground")} />
                    {p.status}
                  </span>
                  <span className="font-mono text-[10px] tabular-nums text-muted-foreground">{p.date}</span>
                </div>
                <h3 className="text-lg font-semibold leading-snug">{p.title}</h3>
                <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">{p.overview}</p>
                <div className="mt-4 text-xs font-mono text-muted-foreground">{p.role}</div>
                <div className="mt-3 inline-flex items-center text-xs font-mono text-primary">
                  Open project <ArrowRight className="ml-1 h-3 w-3 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
          ))}
        </div>
      </PageContainer>
    </>
  );
}
