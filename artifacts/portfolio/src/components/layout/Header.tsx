import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { SearchBar } from "@/components/common/SearchBar";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import { Menu } from "lucide-react";
import { SidebarContent } from "./Sidebar";
import { useState, type ReactNode } from "react";

interface HeaderProps {
  title: string;
  subtitle?: string;
  actions?: ReactNode;
  trailingCrumb?: string;
}

export function Header({ title, subtitle, actions, trailingCrumb }: HeaderProps) {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-20 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="flex items-center gap-3 px-4 py-3 lg:px-8">
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="lg:hidden" aria-label="Open navigation">
              <Menu className="h-5 w-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-64 p-0">
            <SheetTitle className="sr-only">Navigation</SheetTitle>
            <SidebarContent onNavigate={() => setOpen(false)} />
          </SheetContent>
        </Sheet>

        <div className="hidden md:block flex-1 min-w-0">
          <Breadcrumbs trailing={trailingCrumb} />
        </div>

        <div className="ml-auto flex items-center gap-2">
          <div className="hidden sm:block">
            <SearchBar />
          </div>
          {actions}
        </div>
      </div>
      <div className="px-4 pb-5 pt-1 lg:px-8">
        <div className="md:hidden mb-2">
          <Breadcrumbs trailing={trailingCrumb} />
        </div>
        <h1 className="text-2xl lg:text-3xl font-semibold tracking-tight">{title}</h1>
        {subtitle && (
          <p className="mt-1 text-sm text-muted-foreground max-w-2xl">{subtitle}</p>
        )}
      </div>
    </header>
  );
}
