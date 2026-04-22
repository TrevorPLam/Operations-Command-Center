import { useRoute } from "wouter";
import { useGetPlaybookBySlug } from "@workspace/api-client-react/generated/api";
import { Header } from "@/components/layout/Header";
import { PageContainer } from "@/components/common/PageContainer";
import { PageMeta } from "@/components/common/PageMeta";
import { Badge } from "@/components/ui/badge";
import { BookOpen } from "lucide-react";
import { NotFoundPage } from "./not-found";

function renderMarkdownLite(md: string) {
  const lines = md.split("\n");
  return lines.map((line, i) => {
    if (line.startsWith("## ")) return <h2 key={i} className="mt-6 mb-2 text-lg font-semibold">{line.replace("## ", "")}</h2>;
    if (line.trim() === "") return <div key={i} className="h-2" />;
    return <p key={i} className="text-base leading-relaxed text-foreground/90">{line}</p>;
  });
}

export function PlaybookDetailPage() {
  const [, params] = useRoute("/resources/playbooks/:slug");
  const { data: p, isLoading, error } = useGetPlaybookBySlug(params?.slug || "");

  if (isLoading) {
    return (
      <>
        <PageMeta title="Loading..." description="Loading playbook details." />
        <Header title="Playbooks" subtitle="Loading..." />
        <PageContainer>
          <div className="text-center text-muted-foreground">Loading playbook details...</div>
        </PageContainer>
      </>
    );
  }

  if (error || !p) {
    return <NotFoundPage />;
  }

  return (
    <>
      <PageMeta title={p.title} description={p.description} />
      <Header title={p.title} subtitle={p.description} trailingCrumb={p.title} />
      <PageContainer>
        <article className="mx-auto max-w-2xl">
          <div className="flex items-center gap-3 mb-6">
            <Badge variant="secondary" className="font-mono text-[10px]">{p.type}</Badge>
            <span className="inline-flex items-center gap-1 text-[10px] font-mono text-muted-foreground">
              <BookOpen className="h-3 w-3" /> {p.readTime}
            </span>
          </div>
          <div>{renderMarkdownLite(p.content)}</div>
        </article>
      </PageContainer>
    </>
  );
}
