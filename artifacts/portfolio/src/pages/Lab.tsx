import { Header } from "@/components/layout/Header";
import { PageContainer } from "@/components/common/PageContainer";
import { PageMeta } from "@/components/common/PageMeta";
import { Link } from "wouter";
import { ArrowRight, BookOpen, FolderKanban, Cpu } from "lucide-react";

const SECTIONS = [
  { href: "/lab/learning-log", icon: BookOpen, title: "Learning Log", description: "Field notes on operations, leadership, and the boring details that compound.", count: "4 entries" },
  { href: "/lab/projects", icon: FolderKanban, title: "Projects", description: "Side projects and active builds — sandbox for new operational ideas.", count: "3 projects" },
  { href: "/lab/tech-stack", icon: Cpu, title: "Tech Stack", description: "The tools I trust to run finance, payroll, ops, and analytics in production.", count: "12 tools" },
];

export function LabPage() {
  return (
    <>
      <PageMeta title="Lab" description="Trevor's learning, side projects, and operational toolkit." />
      <Header
        title="The Lab"
        subtitle="Where I think out loud, ship side projects, and document what works in production."
      />
      <PageContainer>
        <div className="grid gap-4 md:grid-cols-3">
          {SECTIONS.map(({ href, icon: Icon, title, description, count }) => (
            <Link key={href} href={href} className="group relative block rounded-lg border border-card-border bg-card p-6 hover-elevate">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-md bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                    {count}
                  </span>
                </div>
                <h3 className="text-lg font-semibold">{title}</h3>
                <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">{description}</p>
                <div className="mt-4 inline-flex items-center text-xs font-mono text-primary">
                  Open <ArrowRight className="ml-1 h-3 w-3 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
          ))}
        </div>
      </PageContainer>
    </>
  );
}
