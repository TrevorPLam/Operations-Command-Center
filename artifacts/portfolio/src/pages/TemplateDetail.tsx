import { useRoute } from "wouter";
import { useGetTemplateBySlug } from "@workspace/api-client-react/generated/api";
import { Header } from "@/components/layout/Header";
import { PageContainer } from "@/components/common/PageContainer";
import { PageMeta } from "@/components/common/PageMeta";
import { SectionHeader } from "@/components/common/SectionHeader";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";
import { NotFoundPage } from "./not-found";

export function TemplateDetailPage() {
  const [, params] = useRoute("/resources/templates/:slug");
  const { data: t, isLoading, error } = useGetTemplateBySlug(params?.slug || "");

  if (isLoading) {
    return (
      <>
        <PageMeta title="Loading..." description="Loading template details." />
        <Header title="Templates" subtitle="Loading..." />
        <PageContainer>
          <div className="text-center text-muted-foreground">Loading template details...</div>
        </PageContainer>
      </>
    );
  }

  if (error || !t) {
    return <NotFoundPage />;
  }

  return (
    <>
      <PageMeta title={t.title} description={t.description} />
      <Header
        title={t.title}
        subtitle={t.description}
        trailingCrumb={t.title}
        actions={
          <Button asChild className="gap-2">
            <a href={t.downloadUrl} download>
              <Download className="h-4 w-4" /> Download {t.format}
            </a>
          </Button>
        }
      />
      <PageContainer>
        <div className="grid gap-6 lg:grid-cols-3">
          <article className="lg:col-span-2 space-y-6">
            <div>
              <SectionHeader eyebrow="How to use" title="Best fit and setup" />
              <p className="text-base leading-relaxed text-foreground/90">
                This template was developed inside a live engagement and refined across multiple
                clients. Drop it into your stack as-is, or customize the columns to match your
                workflow. Best used at the start of a quarter so you can establish a baseline
                cadence and track week-over-week.
              </p>
            </div>
            <div>
              <SectionHeader eyebrow="When it works" title="Conditions for success" />
              <ul className="list-disc pl-5 space-y-2 text-base text-foreground/90">
                <li>You have at least one full operating cycle of historical data to import.</li>
                <li>You can dedicate an owner to maintain the template weekly.</li>
                <li>The leadership team agrees to use it as the source of truth for decisions.</li>
              </ul>
            </div>
          </article>
          <aside>
            <div className="rounded-lg border border-card-border bg-card p-5 space-y-3 text-sm">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Format</div>
                <div className="mt-1">{t.format}</div>
              </div>
              <div>
                <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Size</div>
                <div className="mt-1 font-mono">{t.fileSize}</div>
              </div>
              <Button asChild className="w-full gap-2" size="sm">
                <a href={t.downloadUrl} download>
                  <Download className="h-4 w-4" /> Download
                </a>
              </Button>
            </div>
          </aside>
        </div>
      </PageContainer>
    </>
  );
}
