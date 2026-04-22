import { Header } from "@/components/layout/Header";
import { PageContainer } from "@/components/common/PageContainer";
import { PageMeta } from "@/components/common/PageMeta";
import { MetricCard } from "@/components/common/MetricCard";
import { ActivityFeed } from "@/components/common/ActivityFeed";
import { TrustBadge } from "@/components/common/TrustBadge";
import { SectionHeader } from "@/components/common/SectionHeader";
import { Timeline } from "@/components/common/Timeline";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Download, ArrowRight, Activity } from "lucide-react";

const METRICS = [
  { group: "Financial", label: "Annual Revenue Growth", value: "$1.7M", description: "Scaled GrandLux CPA from $1.4M.", trend: "up" as const, delta: "+21%" },
  { group: "Financial", label: "Cash Discrepancy Rate", value: "0.0%", description: "Across high-volume QSR operations.", trend: "down" as const, delta: "-100%" },
  { group: "Financial", label: "Month-End Close", value: "5d", description: "Compressed from 10 days.", trend: "down" as const, delta: "-50%" },
  { group: "People", label: "Frontline Turnover", value: "78%", description: "Down from 120% at KLW Salon Group.", trend: "down" as const, delta: "-42pts" },
  { group: "People", label: "Payroll Accuracy", value: "99.9%", description: "Multi-state, multi-entity processing.", trend: "up" as const, delta: "+4.2pts" },
  { group: "People", label: "Onboarding Speed", value: "-40%", description: "Time-to-productive for new hires.", trend: "down" as const, delta: "-40%" },
  { group: "Systems", label: "Manual Hours Saved", value: "200/mo", description: "Workflow automation across teams.", trend: "up" as const },
  { group: "Systems", label: "Migration Downtime", value: "0 hrs", description: "Zero-downtime ERP and POS rollouts.", trend: "neutral" as const },
  { group: "Systems", label: "User Adoption", value: "100%", description: "Post-launch tool adoption rate.", trend: "up" as const },
];

const QUICK_ACTIONS = [
  { href: "/capabilities", label: "View Capabilities" },
  { href: "/cases", label: "Read Case Studies" },
  { href: "/connect", label: "Connect with Trevor" },
];

export function DashboardPage() {
  return (
    <>
      <PageMeta title="Dashboard" description="Operations command center for Trevor Lam — Operations Leader & Chief of Staff." />
      <Header
        title="Operations Dashboard"
        subtitle="A live snapshot of impact, recent work, and operating philosophy from a senior operations leader and Chief of Staff."
        actions={
          <Button variant="outline" size="sm" asChild>
            <a href="/resume.pdf" download>
              <Download className="h-4 w-4 mr-2" /> Resume
            </a>
          </Button>
        }
      />
      <PageContainer>
        {/* Hero summary */}
        <section className="grid gap-6 lg:grid-cols-5">
          <div className="lg:col-span-3 space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-card-border bg-card px-3 py-1 text-xs">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="font-mono text-muted-foreground uppercase tracking-wider text-[10px]">
                Available · Q3 2026
              </span>
            </div>
            <h2 className="text-3xl lg:text-4xl font-semibold leading-[1.1] tracking-tight">
              I run the operating system <br className="hidden sm:block" />
              of growing businesses.
            </h2>
            <p className="text-base text-muted-foreground leading-relaxed max-w-xl">
              Operations leader and Chief of Staff with a decade across QSR, professional
              services, and multi-unit retail. I build the systems that make the boring
              parts of a business run perfectly so the interesting parts can scale.
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              {QUICK_ACTIONS.map((q) => (
                <Link key={q.href} href={q.href}>
                  <Button variant="secondary" size="sm" className="gap-1.5">
                    {q.label}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Button>
                </Link>
              ))}
            </div>
          </div>
          <div className="lg:col-span-2 grid grid-cols-2 gap-3">
            <MetricCard label="Years in Operations" value="10+" group="Tenure" />
            <MetricCard label="Locations Managed" value="15" group="Scope" />
            <MetricCard label="Revenue Stewarded" value="$15M" group="Financial" />
            <MetricCard label="Teammates Onboarded" value="240+" group="People" />
          </div>
        </section>

        {/* Trust cues */}
        <section>
          <SectionHeader eyebrow="Operating Standards" title="What clients can rely on" />
          <div className="flex flex-wrap gap-2">
            <TrustBadge label="Zero cash discrepancies" />
            <TrustBadge label="Turnover reduced below 80%" />
            <TrustBadge label="100% audit compliance" />
            <TrustBadge label="Zero-downtime migrations" />
            <TrustBadge label="99.9% payroll accuracy" />
            <TrustBadge label="5-day month-end close" />
          </div>
        </section>

        {/* Metrics grid */}
        <section>
          <SectionHeader
            eyebrow="Impact Telemetry"
            title="Quantified outcomes across the portfolio"
            description="Every metric below is sourced from a real engagement. Hover any tile for context."
          />
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {METRICS.map((m) => (
              <MetricCard key={m.label} {...m} />
            ))}
          </div>
        </section>

        {/* Two-col: activity + timeline */}
        <section className="grid gap-6 lg:grid-cols-5">
          <div className="lg:col-span-3 rounded-lg border border-card-border bg-card p-5">
            <SectionHeader
              eyebrow="Live Feed"
              title="Recent activity"
              description="Publications, milestones, and projects from the lab."
              action={
                <Link href="/archive">
                  <Button variant="ghost" size="sm" className="gap-1">
                    Archive <ArrowRight className="h-3.5 w-3.5" />
                  </Button>
                </Link>
              }
            />
            <ActivityFeed />
          </div>
          <div className="lg:col-span-2 rounded-lg border border-card-border bg-card p-5">
            <SectionHeader eyebrow="Trajectory" title="Career timeline" />
            <Timeline />
          </div>
        </section>

        {/* Featured CTA */}
        <section className="rounded-xl border border-primary/20 bg-gradient-to-br from-primary/5 via-card to-card p-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary mb-2">
                Status · Open to Engagements
              </div>
              <h3 className="text-2xl font-semibold">Have an operations problem worth solving?</h3>
              <p className="mt-1 text-sm text-muted-foreground max-w-xl">
                Fractional Chief of Staff, special projects, or full-time leadership.
                Tell me what is broken — I will tell you what it will take to fix it.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Link href="/connect">
                <Button size="lg" className="gap-2">
                  <Activity className="h-4 w-4" /> Start the conversation
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </PageContainer>
    </>
  );
}
