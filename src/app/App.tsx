import React, {
  lazy,
  Suspense,
  useState,
  useCallback,
  useRef,
  useEffect,
} from "react";
import { Sidebar } from "./components/Sidebar";
import { Button } from "./components/ui/button";
import { Toaster, toast } from "sonner";
import type { Lead } from "./components/table-variants/types";
import { TooltipProvider } from "./components/ui/tooltip";
import { INITIAL_LEADS } from "./data/initial-leads";

const DesignSystemPage = lazy(() => import("./pages/DesignSystemPage"));
const LeadsPage = lazy(() => import("./pages/LeadsPage"));
const AgentProfilePage = lazy(() => import("./pages/AgentProfilePage"));
const AddLeadPage = lazy(() => import("./pages/AddLeadPage"));

const SIDEBAR_COLLAPSED = 56;
const SIDEBAR_EXPANDED = 240;

type PageKey = "design" | "leads" | "profile" | "add-lead";

const VALID_PAGES: PageKey[] = ["design", "leads", "profile", "add-lead"];

function readInitialPage(): PageKey {
  if (typeof window === "undefined") return "leads";
  const page = new URLSearchParams(window.location.search).get("page");
  if (page && VALID_PAGES.includes(page as PageKey)) {
    return page as PageKey;
  }
  return "leads";
}

function App() {
  const [currentPage, setCurrentPage] = useState<PageKey>(readInitialPage);
  const [autoHovered, setAutoHovered] = useState(false);
  const hoverTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [allLeads, setAllLeads] = useState<Lead[]>(INITIAL_LEADS);

  const handleMouseEnter = useCallback(() => {
    if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
    hoverTimeoutRef.current = setTimeout(() => setAutoHovered(true), 80);
  }, []);

  const handleMouseLeave = useCallback(() => {
    if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
    hoverTimeoutRef.current = setTimeout(() => setAutoHovered(false), 200);
  }, []);

  useEffect(() => {
    return () => {
      if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
    };
  }, []);

  useEffect(() => {
    const url = new URL(window.location.href);
    url.searchParams.set("page", currentPage);
    window.history.replaceState(null, "", `${url.pathname}?${url.searchParams.toString()}`);
  }, [currentPage]);

  const handleAddLead = useCallback((lead: Lead) => {
    setAllLeads((prev) => [lead, ...prev]);
    toast.success("Lead added", {
      description: `${lead.name} has been added to the pipeline.`,
    });
    setCurrentPage("leads");
  }, []);

  const handleUpdateLead = useCallback((updatedLead: Lead) => {
    setAllLeads((prev) =>
      prev.map((lead) => (lead.id === updatedLead.id ? updatedLead : lead))
    );
  }, []);

  const handleCancelAddLead = useCallback(() => {
    setCurrentPage("leads");
  }, []);

  const handleNavigateToAddLead = useCallback(() => {
    setCurrentPage("add-lead");
  }, []);

  const renderPage = () => {
    if (currentPage === "leads") {
      return (
        <LeadsPage
          onAddLeadClick={handleNavigateToAddLead}
          leads={allLeads}
          onUpdateLead={handleUpdateLead}
        />
      );
    }

    if (currentPage === "profile") {
      return <AgentProfilePage />;
    }

    if (currentPage === "add-lead") {
      return (
        <AddLeadPage
          onSubmit={handleAddLead}
          onCancel={handleCancelAddLead}
          existingLeadIds={allLeads.map((lead) => lead.id)}
        />
      );
    }

    return <DesignSystemPage />;
  };

  return (
    <TooltipProvider delayDuration={200}>
      <div className="flex min-h-screen w-full bg-background font-sans text-foreground">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-[60] rounded bg-card px-3 py-2 text-sm shadow"
        >
          Skip to main content
        </a>

        <div
          className="hidden md:block flex-shrink-0"
          style={{ width: SIDEBAR_COLLAPSED }}
        />

        <div
          className="hidden md:block fixed left-0 top-0 h-full z-30"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          <Sidebar
            className="h-full transition-[width] duration-200 ease-in-out"
            style={{
              width: autoHovered ? SIDEBAR_EXPANDED : SIDEBAR_COLLAPSED,
              ...(autoHovered
                ? { boxShadow: "4px 0 24px rgba(0,0,0,0.08)" }
                : {}),
            }}
            collapsed={!autoHovered}
            onProfileClick={() => setCurrentPage("profile")}
          />
        </div>

        <main
          id="main-content"
          className="flex-1 overflow-hidden h-screen flex flex-col md:ml-0"
        >
          <Suspense
            fallback={
              <div className="flex-1 flex items-center justify-center text-sm text-muted-foreground">
                Loading page…
              </div>
            }
          >
            {renderPage()}
          </Suspense>

          <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 items-end">
            <div className="flex gap-2 bg-card/95 backdrop-blur p-2 rounded-lg border border-border shadow-lg">
              <Button
                variant={currentPage === "design" ? "default" : "outline"}
                size="sm"
                onClick={() => setCurrentPage("design")}
              >
                Style Guide
              </Button>
              <Button
                variant={currentPage === "leads" ? "default" : "outline"}
                size="sm"
                onClick={() => setCurrentPage("leads")}
              >
                Leads
              </Button>
              <Button
                variant={currentPage === "profile" ? "default" : "outline"}
                size="sm"
                onClick={() => setCurrentPage("profile")}
              >
                Profile
              </Button>
            </div>
          </div>
        </main>

        <Toaster position="bottom-left" richColors />
      </div>
    </TooltipProvider>
  );
}

export default App;
