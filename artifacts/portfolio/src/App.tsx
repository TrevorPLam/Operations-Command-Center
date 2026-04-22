import { Switch, Route, Router as WouterRouter, useLocation } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useEffect, lazy, Suspense } from "react";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/layout/ThemeProvider";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { ErrorBoundary } from "@/components/common/ErrorBoundary";
import { LoadingFallback } from "@/components/common/LoadingFallback";
import { setBaseUrl, setErrorCallback, ApiError } from "@workspace/api-client-react/custom-fetch";
import { toast } from "@/hooks/use-toast";

import { DashboardPage } from "@/pages/Dashboard";

const CapabilitiesPage = lazy(() => import("@/pages/Capabilities").then(m => ({ default: m.CapabilitiesPage })));
const CapabilityDetailPage = lazy(() => import("@/pages/CapabilityDetail").then(m => ({ default: m.CapabilityDetailPage })));
const CasesPage = lazy(() => import("@/pages/Cases").then(m => ({ default: m.CasesPage })));
const CaseDetailPage = lazy(() => import("@/pages/CaseDetail").then(m => ({ default: m.CaseDetailPage })));
const ConnectPage = lazy(() => import("@/pages/Connect").then(m => ({ default: m.ConnectPage })));
const LabPage = lazy(() => import("@/pages/Lab").then(m => ({ default: m.LabPage })));
const LearningLogPage = lazy(() => import("@/pages/LearningLog").then(m => ({ default: m.LearningLogPage })));
const LearningLogDetailPage = lazy(() => import("@/pages/LearningLogDetail").then(m => ({ default: m.LearningLogDetailPage })));
const ProjectsPage = lazy(() => import("@/pages/Projects").then(m => ({ default: m.ProjectsPage })));
const ProjectDetailPage = lazy(() => import("@/pages/ProjectDetail").then(m => ({ default: m.ProjectDetailPage })));
const TechStackPage = lazy(() => import("@/pages/TechStack").then(m => ({ default: m.TechStackPage })));
const ResourcesPage = lazy(() => import("@/pages/Resources").then(m => ({ default: m.ResourcesPage })));
const PlaybooksPage = lazy(() => import("@/pages/Playbooks").then(m => ({ default: m.PlaybooksPage })));
const PlaybookDetailPage = lazy(() => import("@/pages/PlaybookDetail").then(m => ({ default: m.PlaybookDetailPage })));
const TemplatesPage = lazy(() => import("@/pages/Templates").then(m => ({ default: m.TemplatesPage })));
const TemplateDetailPage = lazy(() => import("@/pages/TemplateDetail").then(m => ({ default: m.TemplateDetailPage })));
const SkillsMatrixPage = lazy(() => import("@/pages/SkillsMatrix").then(m => ({ default: m.SkillsMatrixPage })));
const SearchPage = lazy(() => import("@/pages/Search").then(m => ({ default: m.SearchPage })));
const ArchivePage = lazy(() => import("@/pages/Archive").then(m => ({ default: m.ArchivePage })));
const NotFoundPage = lazy(() => import("@/pages/not-found").then(m => ({ default: m.NotFoundPage })));

const queryClient = new QueryClient();

// Configure API base URL
setBaseUrl(import.meta.env.VITE_API_BASE_URL || "http://localhost:3001");

// Register error callback for API errors
setErrorCallback((error: ApiError) => {
  console.error("API error:", error);

  if (error.status === 404) {
    toast({
      title: "Not found",
      description: "The requested resource could not be found.",
      variant: "destructive",
    });
  } else if (error.status >= 500) {
    toast({
      title: "Server error",
      description: "An error occurred on the server. Please try again later.",
      variant: "destructive",
    });
  } else if (error.status === 0 || error.message.includes("fetch")) {
    toast({
      title: "Connection error",
      description: "Unable to connect to the server. Please check your connection.",
      variant: "destructive",
    });
  } else {
    toast({
      title: "Error",
      description: error.message || "An unexpected error occurred.",
      variant: "destructive",
    });
  }
});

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
      <Route path="/capabilities">
        {(params) => (
          <Suspense fallback={<LoadingFallback />}>
            <CapabilitiesPage />
          </Suspense>
        )}
      </Route>
      <Route path="/capabilities/:slug">
        {(params) => (
          <Suspense fallback={<LoadingFallback />}>
            <CapabilityDetailPage />
          </Suspense>
        )}
      </Route>
      <Route path="/cases">
        {(params) => (
          <Suspense fallback={<LoadingFallback />}>
            <CasesPage />
          </Suspense>
        )}
      </Route>
      <Route path="/cases/:slug">
        {(params) => (
          <Suspense fallback={<LoadingFallback />}>
            <CaseDetailPage />
          </Suspense>
        )}
      </Route>
      <Route path="/connect">
        {(params) => (
          <Suspense fallback={<LoadingFallback />}>
            <ConnectPage />
          </Suspense>
        )}
      </Route>
      <Route path="/lab">
        {(params) => (
          <Suspense fallback={<LoadingFallback />}>
            <LabPage />
          </Suspense>
        )}
      </Route>
      <Route path="/lab/learning-log">
        {(params) => (
          <Suspense fallback={<LoadingFallback />}>
            <LearningLogPage />
          </Suspense>
        )}
      </Route>
      <Route path="/lab/learning-log/:slug">
        {(params) => (
          <Suspense fallback={<LoadingFallback />}>
            <LearningLogDetailPage />
          </Suspense>
        )}
      </Route>
      <Route path="/lab/projects">
        {(params) => (
          <Suspense fallback={<LoadingFallback />}>
            <ProjectsPage />
          </Suspense>
        )}
      </Route>
      <Route path="/lab/projects/:slug">
        {(params) => (
          <Suspense fallback={<LoadingFallback />}>
            <ProjectDetailPage />
          </Suspense>
        )}
      </Route>
      <Route path="/lab/tech-stack">
        {(params) => (
          <Suspense fallback={<LoadingFallback />}>
            <TechStackPage />
          </Suspense>
        )}
      </Route>
      <Route path="/resources">
        {(params) => (
          <Suspense fallback={<LoadingFallback />}>
            <ResourcesPage />
          </Suspense>
        )}
      </Route>
      <Route path="/resources/playbooks">
        {(params) => (
          <Suspense fallback={<LoadingFallback />}>
            <PlaybooksPage />
          </Suspense>
        )}
      </Route>
      <Route path="/resources/playbooks/:slug">
        {(params) => (
          <Suspense fallback={<LoadingFallback />}>
            <PlaybookDetailPage />
          </Suspense>
        )}
      </Route>
      <Route path="/resources/templates">
        {(params) => (
          <Suspense fallback={<LoadingFallback />}>
            <TemplatesPage />
          </Suspense>
        )}
      </Route>
      <Route path="/resources/templates/:slug">
        {(params) => (
          <Suspense fallback={<LoadingFallback />}>
            <TemplateDetailPage />
          </Suspense>
        )}
      </Route>
      <Route path="/resources/skills-matrix">
        {(params) => (
          <Suspense fallback={<LoadingFallback />}>
            <SkillsMatrixPage />
          </Suspense>
        )}
      </Route>
      <Route path="/search">
        {(params) => (
          <Suspense fallback={<LoadingFallback />}>
            <SearchPage />
          </Suspense>
        )}
      </Route>
      <Route path="/archive">
        {(params) => (
          <Suspense fallback={<LoadingFallback />}>
            <ArchivePage />
          </Suspense>
        )}
      </Route>
      <Route>
        {(params) => (
          <Suspense fallback={<LoadingFallback />}>
            <NotFoundPage />
          </Suspense>
        )}
      </Route>
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          <TooltipProvider>
            <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
              <a
                href="#main-content"
                className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-primary focus:text-primary-foreground focus:rounded-md"
              >
                Skip to content
              </a>
              <ScrollToTop />
              <CommandKListener />
              <DashboardLayout id="main-content">
                <Router />
              </DashboardLayout>
            </WouterRouter>
            <Toaster />
          </TooltipProvider>
        </ThemeProvider>
      </QueryClientProvider>
    </ErrorBoundary>
  );
}

export default App;
