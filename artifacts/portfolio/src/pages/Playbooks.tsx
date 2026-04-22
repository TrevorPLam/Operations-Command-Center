import { Header } from "@/components/layout/Header";
import { PageContainer } from "@/components/common/PageContainer";
import { PageMeta } from "@/components/common/PageMeta";
import { useGetPlaybooks } from "@workspace/api-client-react/generated/api";
import { Link } from "wouter";
import { ArrowRight, BookOpen } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export function PlaybooksPage() {
  const { data: playbooks, isLoading, error } = useGetPlaybooks();

  if (isLoading) {
    return (
      <>
        <PageMeta title="Playbooks" description="Step-by-step process playbooks for operators." />
        <Header
          title="Playbooks"
          subtitle="The exact processes I use in production engagements — written for operators, not consultants."
          trailingCrumb="Playbooks"
        />
        <PageContainer>
          <div className="text-center text-muted-foreground">Loading playbooks...</div>
        </PageContainer>
      </>
    );
  }

  if (error) {
    return (
      <>
        <PageMeta title="Playbooks" description="Step-by-step process playbooks for operators." />
        <Header
          title="Playbooks"
          subtitle="The exact processes I use in production engagements — written for operators, not consultants."
          trailingCrumb="Playbooks"
        />
        <PageContainer>
          <div className="text-center text-destructive">Failed to load playbooks. Please try again later.</div>
        </PageContainer>
      </>
    );
  }

  return (
    <>
      <PageMeta title="Playbooks" description="Step-by-step process playbooks for operators." />
      <Header
        title="Playbooks"
        subtitle="The exact processes I use in production engagements — written for operators, not consultants."
        trailingCrumb="Playbooks"
      />
      <PageContainer>
        <div className="grid gap-4 md:grid-cols-2">
          {playbooks?.map((p) => (
            <Link key={p.id} href={`/resources/playbooks/${p.slug}`} className="group block rounded-lg border border-card-border bg-card p-6 hover-elevate">
                <div className="flex items-center justify-between mb-3">
                  <Badge variant="secondary" className="font-mono text-[10px]">{p.type}</Badge>
                  <span className="inline-flex items-center gap-1 text-[10px] font-mono text-muted-foreground">
                    <BookOpen className="h-3 w-3" /> {p.readTime}
                  </span>
                </div>
                <h3 className="text-lg font-semibold leading-snug">{p.title}</h3>
                <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">{p.description}</p>
                <div className="mt-4 inline-flex items-center text-xs font-mono text-primary">
                  Read playbook <ArrowRight className="ml-1 h-3 w-3 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
          ))}
        </div>
      </PageContainer>
    </>
  );
}
