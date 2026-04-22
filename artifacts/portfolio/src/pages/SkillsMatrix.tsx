import { Header } from "@/components/layout/Header";
import { PageContainer } from "@/components/common/PageContainer";
import { PageMeta } from "@/components/common/PageMeta";
import { useGetSkills } from "@workspace/api-client-react/generated/api";
import { useMemo } from "react";
import { cn } from "@/lib/utils";

const LEVEL_LABELS = ["", "Novice", "Familiar", "Proficient", "Advanced", "Expert"];

export function SkillsMatrixPage() {
  const { data: skills, isLoading, error } = useGetSkills();

  // Group skills by category
  const skillsMatrix = useMemo(() => {
    if (!skills) return [];
    const grouped = skills.reduce((acc, skill) => {
      const category = skill.category || "Other";
      if (!acc[category]) {
        acc[category] = { id: category, name: category, skills: [] };
      }
      acc[category].skills.push(skill);
      return acc;
    }, {} as Record<string, { id: string; name: string; skills: typeof skills }>);
    return Object.values(grouped);
  }, [skills]);

  if (isLoading) {
    return (
      <>
        <PageMeta title="Skills Matrix" description="Transparent view of skill depth by category." />
        <Header
          title="Skills Matrix"
          subtitle="A transparent view of where I'm expert, where I'm advanced, and what context produced each rating."
          trailingCrumb="Skills Matrix"
        />
        <PageContainer>
          <div className="text-center text-muted-foreground">Loading skills matrix...</div>
        </PageContainer>
      </>
    );
  }

  if (error) {
    return (
      <>
        <PageMeta title="Skills Matrix" description="Transparent view of skill depth by category." />
        <Header
          title="Skills Matrix"
          subtitle="A transparent view of where I'm expert, where I'm advanced, and what context produced each rating."
          trailingCrumb="Skills Matrix"
        />
        <PageContainer>
          <div className="text-center text-destructive">Failed to load skills matrix. Please try again later.</div>
        </PageContainer>
      </>
    );
  }

  return (
    <>
      <PageMeta title="Skills Matrix" description="Transparent view of skill depth by category." />
      <Header
        title="Skills Matrix"
        subtitle="A transparent view of where I'm expert, where I'm advanced, and what context produced each rating."
        trailingCrumb="Skills Matrix"
      />
      <PageContainer>
        <div className="space-y-8">
          {skillsMatrix.map((cat) => (
            <section key={cat.id}>
              <h2 className="font-mono text-[11px] uppercase tracking-[0.18em] text-primary mb-3">
                {cat.name}
              </h2>
              <div className="overflow-hidden rounded-lg border border-card-border bg-card">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-card-border bg-muted/40 text-left">
                      <th className="px-4 py-2.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground w-1/4">Skill</th>
                      <th className="px-4 py-2.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground w-40">Level</th>
                      <th className="px-4 py-2.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Context</th>
                    </tr>
                  </thead>
                  <tbody>
                    {cat.skills.map((s) => (
                      <tr key={s.id} className="border-b border-card-border last:border-0">
                        <td className="px-4 py-3 font-medium align-top">{s.name}</td>
                        <td className="px-4 py-3 align-top">
                          <div className="flex items-center gap-2">
                            <div className="flex gap-0.5">
                              {[1, 2, 3, 4, 5].map((n) => (
                                <span
                                  key={n}
                                  className={cn(
                                    "h-1.5 w-5 rounded-sm",
                                    n <= s.level ? "bg-primary" : "bg-muted"
                                  )}
                                />
                              ))}
                            </div>
                            <span className="font-mono text-[10px] text-muted-foreground uppercase tracking-wider">
                              {LEVEL_LABELS[s.level]}
                            </span>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-muted-foreground align-top">{s.context}</td>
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
