import { Link, useLocation } from "wouter";
import {
  LayoutDashboard,
  Layers,
  Briefcase,
  FlaskConical,
  BookOpen,
  FolderKanban,
  Cpu,
  Library,
  FileText,
  Grid3x3,
  Search,
  Archive,
  Linkedin,
  Mail,
  Moon,
  Sun,
} from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface NavItem {
  href: string;
  label: string;
  icon: typeof LayoutDashboard;
}

interface NavGroup {
  label?: string;
  items: NavItem[];
}

const NAV: NavGroup[] = [
  {
    items: [{ href: "/", label: "Dashboard", icon: LayoutDashboard }],
  },
  {
    label: "Work",
    items: [
      { href: "/capabilities", label: "Capabilities", icon: Layers },
      { href: "/cases", label: "Case Studies", icon: Briefcase },
    ],
  },
  {
    label: "Lab",
    items: [
      { href: "/lab", label: "Overview", icon: FlaskConical },
      { href: "/lab/learning-log", label: "Learning Log", icon: BookOpen },
      { href: "/lab/projects", label: "Projects", icon: FolderKanban },
      { href: "/lab/tech-stack", label: "Tech Stack", icon: Cpu },
    ],
  },
  {
    label: "Resources",
    items: [
      { href: "/resources", label: "Library", icon: Library },
      { href: "/resources/playbooks", label: "Playbooks", icon: FileText },
      { href: "/resources/templates", label: "Templates", icon: FileText },
      { href: "/resources/skills-matrix", label: "Skills Matrix", icon: Grid3x3 },
    ],
  },
  {
    label: "Index",
    items: [
      { href: "/search", label: "Search", icon: Search },
      { href: "/archive", label: "Archive", icon: Archive },
    ],
  },
];

function isActive(current: string, href: string) {
  if (href === "/") return current === "/";
  return current === href || current.startsWith(href + "/");
}

export function SidebarContent({ onNavigate }: { onNavigate?: () => void }) {
  const [location] = useLocation();
  const { theme, setTheme } = useTheme();

  return (
    <div className="flex h-full flex-col bg-sidebar text-sidebar-foreground">
      <div className="border-b border-sidebar-border px-5 py-5">
        <Link href="/" onClick={onNavigate}>
          <div className="flex items-center gap-3 cursor-pointer">
            <div className="flex h-9 w-9 items-center justify-center rounded-md bg-primary text-primary-foreground font-mono text-sm font-bold">
              TL
            </div>
            <div className="min-w-0">
              <div className="text-sm font-semibold truncate">Trevor Lam</div>
              <div className="text-[11px] uppercase tracking-wider text-muted-foreground font-mono">
                Operations · CoS
              </div>
            </div>
          </div>
        </Link>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-5">
        {NAV.map((group, gi) => (
          <div key={gi}>
            {group.label && (
              <div className="px-2 pb-2 text-[10px] font-mono uppercase tracking-[0.15em] text-muted-foreground">
                {group.label}
              </div>
            )}
            <ul className="space-y-0.5">
              {group.items.map((item) => {
                const active = isActive(location, item.href);
                const Icon = item.icon;
                return (
                  <li key={item.href}>
                    <Link href={item.href} onClick={onNavigate} className={cn(
                          "flex items-center gap-2.5 rounded-md px-2.5 py-1.5 text-sm transition-colors hover-elevate",
                          active
                            ? "bg-sidebar-accent text-sidebar-accent-foreground font-medium"
                            : "text-muted-foreground hover:text-sidebar-foreground"
                        )}
                      >
                        <Icon className="h-4 w-4 shrink-0" />
                        <span className="truncate">{item.label}</span>
                        {active && (
                          <span className="ml-auto h-1.5 w-1.5 rounded-full bg-primary" />
                        )}
                      </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      <div className="border-t border-sidebar-border p-3 space-y-2">
        <Link href="/connect" onClick={onNavigate}>
          <Button className="w-full justify-start gap-2" size="sm" variant="default">
            <Mail className="h-4 w-4" />
            Connect with Trevor
          </Button>
        </Link>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            className="flex-1 gap-2"
            asChild
          >
            <a href="https://linkedin.com/in/trevor-lam" target="_blank" rel="noopener noreferrer">
              <Linkedin className="h-4 w-4" />
              LinkedIn
            </a>
          </Button>
          <Button
            variant="outline"
            size="default"
            className="w-11 h-11 p-0"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            aria-label="Toggle theme"
          >
            <Sun className="h-4 w-4 dark:hidden" />
            <Moon className="hidden h-4 w-4 dark:block" />
          </Button>
        </div>
        <div className="px-1 pt-1 text-[10px] font-mono text-muted-foreground">
          v2.4.1 · Last updated Apr 2026
        </div>
      </div>
    </div>
  );
}

export function Sidebar() {
  return (
    <aside className="hidden lg:flex lg:fixed lg:inset-y-0 lg:left-0 lg:z-30 lg:w-64 lg:border-r lg:border-sidebar-border">
      <SidebarContent />
    </aside>
  );
}
