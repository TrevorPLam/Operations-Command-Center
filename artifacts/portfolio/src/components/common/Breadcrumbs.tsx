import { Link, useLocation } from "wouter";
import { ChevronRight, Home } from "lucide-react";

const LABEL_OVERRIDES: Record<string, string> = {
  "": "Dashboard",
  capabilities: "Capabilities",
  cases: "Case Studies",
  connect: "Connect",
  lab: "Lab",
  "learning-log": "Learning Log",
  projects: "Projects",
  "tech-stack": "Tech Stack",
  resources: "Resources",
  playbooks: "Playbooks",
  templates: "Templates",
  "skills-matrix": "Skills Matrix",
  search: "Search",
  archive: "Archive",
};

function humanize(seg: string) {
  if (LABEL_OVERRIDES[seg] !== undefined) return LABEL_OVERRIDES[seg];
  return seg
    .split("-")
    .map((s) => s.charAt(0).toUpperCase() + s.slice(1))
    .join(" ");
}

export function Breadcrumbs({ trailing }: { trailing?: string }) {
  const [location] = useLocation();
  const segments = location.split("/").filter(Boolean);

  const crumbs: { href: string; label: string }[] = [{ href: "/", label: "Dashboard" }];
  let acc = "";
  segments.forEach((seg, i) => {
    acc += "/" + seg;
    const isLast = i === segments.length - 1;
    crumbs.push({
      href: acc,
      label: isLast && trailing ? trailing : humanize(seg),
    });
  });

  return (
    <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs font-mono text-muted-foreground">
      {crumbs.map((c, i) => (
        <div key={c.href} className="flex items-center gap-1.5">
          {i > 0 && <ChevronRight className="h-3 w-3 opacity-50" />}
          {i === 0 && <Home className="h-3 w-3" />}
          {i === crumbs.length - 1 ? (
            <span className="text-foreground">{c.label}</span>
          ) : (
            <Link href={c.href} className="hover:text-foreground transition-colors">{c.label}</Link>
          )}
        </div>
      ))}
    </nav>
  );
}
