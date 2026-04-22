import { Header } from "@/components/layout/Header";
import { PageContainer } from "@/components/common/PageContainer";
import { PageMeta } from "@/components/common/PageMeta";
import { useGetTemplates } from "@workspace/api-client-react/generated/api";
import { Link } from "wouter";
import { Download, FileSpreadsheet, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";

const ICON = {
  Excel: FileSpreadsheet,
  Notion: FileText,
  PDF: FileText,
  Word: FileText,
};

export function TemplatesPage() {
  const { data: templates, isLoading, error } = useGetTemplates();

  if (isLoading) {
    return (
      <>
        <PageMeta title="Templates" description="Downloadable operational artifacts." />
        <Header
          title="Templates"
          subtitle="Downloadable artifacts built from real engagements."
          trailingCrumb="Templates"
        />
        <PageContainer>
          <div className="text-center text-muted-foreground">Loading templates...</div>
        </PageContainer>
      </>
    );
  }

  if (error) {
    return (
      <>
        <PageMeta title="Templates" description="Downloadable operational artifacts." />
        <Header
          title="Templates"
          subtitle="Downloadable artifacts built from real engagements."
          trailingCrumb="Templates"
        />
        <PageContainer>
          <div className="text-center text-destructive">Failed to load templates. Please try again later.</div>
        </PageContainer>
      </>
    );
  }

  return (
    <>
      <PageMeta title="Templates" description="Downloadable operational artifacts." />
      <Header
        title="Templates"
        subtitle="Downloadable artifacts built from real engagements."
        trailingCrumb="Templates"
      />
      <PageContainer>
        <div className="grid gap-4 md:grid-cols-3">
          {templates?.map((t) => {
            const Icon = ICON[t.format];
            return (
              <div key={t.id} className="rounded-lg border border-card-border bg-card p-6">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-md bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                    {t.format} · {t.fileSize}
                  </span>
                </div>
                <h3 className="text-base font-semibold leading-snug">{t.title}</h3>
                <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">{t.description}</p>
                <div className="mt-4 flex items-center gap-2">
                  <Button asChild className="gap-2 flex-1" size="sm">
                    <a href={t.downloadUrl} download>
                      <Download className="h-4 w-4" /> Download
                    </a>
                  </Button>
                  <Link href={`/resources/templates/${t.slug}`}>
                    <Button variant="outline" size="sm">Details</Button>
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </PageContainer>
    </>
  );
}
