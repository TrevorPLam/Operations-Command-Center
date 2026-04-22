import { Header } from "@/components/layout/Header";
import { PageContainer } from "@/components/common/PageContainer";
import { PageMeta } from "@/components/common/PageMeta";
import { useGetCapabilities } from "@workspace/api-client-react/generated/api";
import { Link } from "wouter";
import { ArrowRight, LineChart, Users, Server, Activity, Target } from "lucide-react";

const ICON_MAP: Record<string, typeof LineChart> = {
  LineChart, Users, Server, Activity, Target,
};

export function CapabilitiesPage() {
  const { data: capabilities, isLoading, error } = useGetCapabilities();

  if (isLoading) {
    return (
      <>
        <PageMeta title="Capabilities" description="Core capability areas: operations, HR/payroll, financial, customer, and systems." />
        <Header
          title="Capabilities"
          subtitle="Five core areas where I deliver measurable, repeatable operational results."
        />
        <PageContainer>
          <div className="text-center text-muted-foreground">Loading capabilities...</div>
        </PageContainer>
      </>
    );
  }

  if (error) {
    return (
      <>
        <PageMeta title="Capabilities" description="Core capability areas: operations, HR/payroll, financial, customer, and systems." />
        <Header
          title="Capabilities"
          subtitle="Five core areas where I deliver measurable, repeatable operational results."
        />
        <PageContainer>
          <div className="text-center text-destructive">Failed to load capabilities. Please try again later.</div>
        </PageContainer>
      </>
    );
  }

  return (
    <>
      <PageMeta title="Capabilities" description="Core capability areas: operations, HR/payroll, financial, customer, and systems." />
      <Header
        title="Capabilities"
        subtitle="Five core areas where I deliver measurable, repeatable operational results."
      />
      <PageContainer>
        <div className="grid gap-4 sm:grid-cols-2">
          {capabilities?.map((cap) => {
            const Icon = ICON_MAP[cap.icon] || Activity;
            return (
              <Link key={cap.id} href={`/capabilities/${cap.slug}`} className="group block rounded-lg border border-card-border bg-card p-6 transition-all hover-elevate">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-md bg-primary/10 text-primary">
                      <Icon className="h-5 w-5" />
                    </div>
                    <ArrowRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary" />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold">{cap.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground leading-relaxed">
                    {cap.shortDescription}
                  </p>
                  <div className="mt-5 grid grid-cols-3 gap-2 border-t border-card-border pt-4">
                    {cap.kpis.map((kpi) => (
                      <div key={kpi.label}>
                        <div className="font-mono text-base font-semibold tabular-nums">
                          {kpi.value}
                        </div>
                        <div className="text-[10px] uppercase tracking-wider text-muted-foreground mt-0.5">
                          {kpi.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </Link>
            );
          })}
        </div>
      </PageContainer>
    </>
  );
}
