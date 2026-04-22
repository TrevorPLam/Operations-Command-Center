import { Link } from "wouter";
import { Header } from "@/components/layout/Header";
import { PageContainer } from "@/components/common/PageContainer";
import { PageMeta } from "@/components/common/PageMeta";
import { Button } from "@/components/ui/button";
import { LayoutDashboard, Briefcase, Layers, Search } from "lucide-react";

export function NotFoundPage() {
  return (
    <>
      <PageMeta title="Not Found" />
      <Header title="404 — Page not found" subtitle="That route is not on the operations map. Here are some places that are." />
      <PageContainer>
        <div className="rounded-xl border border-card-border bg-card p-10 text-center">
          <div className="mx-auto mb-4 inline-flex items-center gap-2 rounded-full border border-border bg-muted px-3 py-1 font-mono text-xs text-muted-foreground">
            <span className="h-2 w-2 rounded-full bg-destructive" /> ROUTE_NOT_FOUND
          </div>
          <h2 className="text-3xl font-semibold tracking-tight">Lost in the system</h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
            This page either moved, was archived, or never existed. Use one of the
            entrances below or the search to find what you need.
          </p>
          <div className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-4 max-w-2xl mx-auto">
            <Link href="/"><Button variant="outline" className="w-full justify-start gap-2"><LayoutDashboard className="h-4 w-4" /> Dashboard</Button></Link>
            <Link href="/cases"><Button variant="outline" className="w-full justify-start gap-2"><Briefcase className="h-4 w-4" /> Cases</Button></Link>
            <Link href="/capabilities"><Button variant="outline" className="w-full justify-start gap-2"><Layers className="h-4 w-4" /> Capabilities</Button></Link>
            <Link href="/search"><Button variant="outline" className="w-full justify-start gap-2"><Search className="h-4 w-4" /> Search</Button></Link>
          </div>
        </div>
      </PageContainer>
    </>
  );
}

export default NotFoundPage;
