import { Header } from "@/components/layout/Header";
import { PageContainer } from "@/components/common/PageContainer";
import { PageMeta } from "@/components/common/PageMeta";
import { Link } from "wouter";
import { ArrowRight, FileText, Download, Grid3x3 } from "lucide-react";

const SECTIONS = [
  { href: "/resources/playbooks", icon: FileText, title: "Playbooks", description: "Step-by-step processes for the operational problems I have solved most often.", count: "2 playbooks" },
  { href: "/resources/templates", icon: Download, title: "Templates", description: "Downloadable spreadsheets and Notion docs you can use this week.", count: "3 templates" },
  { href: "/resources/skills-matrix", icon: Grid3x3, title: "Skills Matrix", description: "A transparent view of where I am expert, advanced, and learning.", count: "3 categories" },
];

export function ResourcesPage() {
  return (
    <>
      <PageMeta title="Resources" description="Playbooks, templates, and the skills matrix for operators and business leaders." />
      <Header
        title="Resources"
        subtitle="Take the work with you. Free playbooks, templates, and a transparent skills matrix."
      />
      <PageContainer>
        <div className="grid gap-4 md:grid-cols-3">
          {SECTIONS.map(({ href, icon: Icon, title, description, count }) => (
            <Link key={href} href={href} className="group relative block rounded-lg border border-card-border bg-card p-6 hover-elevate">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-md bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">{count}</span>
                </div>
                <h3 className="text-lg font-semibold">{title}</h3>
                <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">{description}</p>
                <div className="mt-4 inline-flex items-center text-xs font-mono text-primary">
                  Browse <ArrowRight className="ml-1 h-3 w-3 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
          ))}
        </div>
      </PageContainer>
    </>
  );
}
