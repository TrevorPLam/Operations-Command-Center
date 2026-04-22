import { useRoute } from "wouter";
import { useGetLearningLogBySlug } from "@workspace/api-client-react/generated/api";
import { Header } from "@/components/layout/Header";
import { PageContainer } from "@/components/common/PageContainer";
import { PageMeta } from "@/components/common/PageMeta";
import { Badge } from "@/components/ui/badge";
import { NotFoundPage } from "./not-found";

export function LearningLogDetailPage() {
  const [, params] = useRoute("/lab/learning-log/:slug");
  const { data: entry, isLoading, error } = useGetLearningLogBySlug(params?.slug || "");

  if (isLoading) {
    return (
      <>
        <PageMeta title="Loading..." description="Loading learning log details." />
        <Header title="Learning Log" subtitle="Loading..." />
        <PageContainer>
          <div className="text-center text-muted-foreground">Loading learning log details...</div>
        </PageContainer>
      </>
    );
  }

  if (error || !entry) {
    return <NotFoundPage />;
  }

  return (
    <>
      <PageMeta title={entry.title} description={entry.excerpt} />
      <Header title={entry.title} subtitle={entry.excerpt} trailingCrumb={entry.title} />
      <PageContainer>
        <article className="mx-auto max-w-2xl">
          <div className="flex items-center gap-3 mb-6">
            <span className="font-mono text-xs tabular-nums text-muted-foreground">{entry.date}</span>
            <span className="text-muted-foreground">·</span>
            <div className="flex gap-1.5">
              {entry.tags.map((t) => (
                <Badge key={t} variant="secondary" className="text-[10px] font-mono">{t}</Badge>
              ))}
            </div>
          </div>
          <div className="prose prose-neutral dark:prose-invert max-w-none">
            <p className="text-base leading-[1.75] whitespace-pre-line">{entry.content}</p>
          </div>
        </article>
      </PageContainer>
    </>
  );
}
