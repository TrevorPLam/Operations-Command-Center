import { Switch, Route, Router as WouterRouter, useLocation } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useEffect } from "react";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/layout/ThemeProvider";
import { DashboardLayout } from "@/components/layout/DashboardLayout";

import { DashboardPage } from "@/pages/Dashboard";
import { CapabilitiesPage } from "@/pages/Capabilities";
import { CapabilityDetailPage } from "@/pages/CapabilityDetail";
import { CasesPage } from "@/pages/Cases";
import { CaseDetailPage } from "@/pages/CaseDetail";
import { ConnectPage } from "@/pages/Connect";
import { LabPage } from "@/pages/Lab";
import { LearningLogPage } from "@/pages/LearningLog";
import { LearningLogDetailPage } from "@/pages/LearningLogDetail";
import { ProjectsPage } from "@/pages/Projects";
import { ProjectDetailPage } from "@/pages/ProjectDetail";
import { TechStackPage } from "@/pages/TechStack";
import { ResourcesPage } from "@/pages/Resources";
import { PlaybooksPage } from "@/pages/Playbooks";
import { PlaybookDetailPage } from "@/pages/PlaybookDetail";
import { TemplatesPage } from "@/pages/Templates";
import { TemplateDetailPage } from "@/pages/TemplateDetail";
import { SkillsMatrixPage } from "@/pages/SkillsMatrix";
import { SearchPage } from "@/pages/Search";
import { ArchivePage } from "@/pages/Archive";
import { NotFoundPage } from "@/pages/not-found";

const queryClient = new QueryClient();

function ScrollToTop() {
  const [location] = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [location]);
  return null;
}

function CommandKListener() {
  const [, navigate] = useLocation();
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        navigate("/search");
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [navigate]);
  return null;
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={DashboardPage} />
      <Route path="/capabilities" component={CapabilitiesPage} />
      <Route path="/capabilities/:slug" component={CapabilityDetailPage} />
      <Route path="/cases" component={CasesPage} />
      <Route path="/cases/:slug" component={CaseDetailPage} />
      <Route path="/connect" component={ConnectPage} />
      <Route path="/lab" component={LabPage} />
      <Route path="/lab/learning-log" component={LearningLogPage} />
      <Route path="/lab/learning-log/:slug" component={LearningLogDetailPage} />
      <Route path="/lab/projects" component={ProjectsPage} />
      <Route path="/lab/projects/:slug" component={ProjectDetailPage} />
      <Route path="/lab/tech-stack" component={TechStackPage} />
      <Route path="/resources" component={ResourcesPage} />
      <Route path="/resources/playbooks" component={PlaybooksPage} />
      <Route path="/resources/playbooks/:slug" component={PlaybookDetailPage} />
      <Route path="/resources/templates" component={TemplatesPage} />
      <Route path="/resources/templates/:slug" component={TemplateDetailPage} />
      <Route path="/resources/skills-matrix" component={SkillsMatrixPage} />
      <Route path="/search" component={SearchPage} />
      <Route path="/archive" component={ArchivePage} />
      <Route component={NotFoundPage} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
        <TooltipProvider>
          <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
            <ScrollToTop />
            <CommandKListener />
            <DashboardLayout>
              <Router />
            </DashboardLayout>
          </WouterRouter>
          <Toaster />
        </TooltipProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
