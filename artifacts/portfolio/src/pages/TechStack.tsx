import { Header } from "@/components/layout/Header";
import { PageContainer } from "@/components/common/PageContainer";
import { PageMeta } from "@/components/common/PageMeta";
import { techStack } from "@/data/tech-stack";
import { cn } from "@/lib/utils";

const PROFICIENCY_COLOR = {
  Expert: "bg-primary/15 text-primary",
  Advanced: "bg-emerald-500/15 text-emerald-500",
  Proficient: "bg-muted text-muted-foreground",
};

export function TechStackPage() {
  return (
    <>
      <PageMeta title="Tech Stack" description="The tools I trust to run finance, payroll, operations, and analytics in production." />
      <Header
        title="Tech Stack"
        subtitle="Tools I have battle-tested in production. Not a wishlist — only what I have personally deployed and operated."
        trailingCrumb="Tech Stack"
      />
      <PageContainer>
        <div className="space-y-8">
          {techStack.map((cat) => (
            <section key={cat.category}>
              <h2 className="font-mono text-[11px] uppercase tracking-[0.18em] text-primary mb-3">
                {cat.category}
              </h2>
              <div className="overflow-hidden rounded-lg border border-card-border bg-card">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-card-border bg-muted/40 text-left">
                      <th className="px-4 py-2.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground w-1/3">Tool</th>
                      <th className="px-4 py-2.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Use case</th>
                      <th className="px-4 py-2.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground w-32">Proficiency</th>
                      <th className="px-4 py-2.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground w-20 text-right">Years</th>
                    </tr>
                  </thead>
                  <tbody>
                    {cat.items.map((item) => (
                      <tr key={item.name} className="border-b border-card-border last:border-0 hover:bg-muted/30">
                        <td className="px-4 py-3 font-medium">{item.name}</td>
                        <td className="px-4 py-3 text-muted-foreground">{item.description}</td>
                        <td className="px-4 py-3">
                          <span className={cn("inline-block rounded px-2 py-0.5 text-[10px] font-mono uppercase tracking-wider", PROFICIENCY_COLOR[item.proficiency])}>
                            {item.proficiency}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-right font-mono tabular-nums">{item.years}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          ))}
        </div>
      </PageContainer>
    </>
  );
}
