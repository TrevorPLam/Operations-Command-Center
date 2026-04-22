import { Link } from "wouter";
import { Mail, Linkedin } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-16 border-t border-border bg-muted/30">
      <div className="grid grid-cols-1 gap-6 px-4 py-8 lg:grid-cols-3 lg:px-8">
        <div className="space-y-2">
          <div className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
            About
          </div>
          <p className="text-sm text-foreground/80 leading-relaxed max-w-md">
            Trevor Lam is an operations leader and Chief of Staff with a decade of
            experience turning chaotic businesses into calm, profitable systems.
          </p>
        </div>
        <div className="space-y-2">
          <div className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
            Contact
          </div>
          <ul className="space-y-1.5 text-sm">
            <li>
              <a
                href="mailto:trevor@trevorlam.co"
                className="inline-flex items-center gap-2 text-foreground/80 hover:text-primary transition-colors"
              >
                <Mail className="h-3.5 w-3.5" />
                trevor@trevorlam.co
              </a>
            </li>
            <li>
              <a
                href="https://linkedin.com/in/trevor-lam"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-foreground/80 hover:text-primary transition-colors"
              >
                <Linkedin className="h-3.5 w-3.5" />
                /in/trevor-lam
              </a>
            </li>
          </ul>
        </div>
        <div className="space-y-2">
          <div className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
            Sitemap
          </div>
          <ul className="grid grid-cols-2 gap-1 text-sm">
            <li><Link href="/capabilities" className="text-foreground/80 hover:text-primary">Capabilities</Link></li>
            <li><Link href="/cases" className="text-foreground/80 hover:text-primary">Case Studies</Link></li>
            <li><Link href="/lab" className="text-foreground/80 hover:text-primary">Lab</Link></li>
            <li><Link href="/resources" className="text-foreground/80 hover:text-primary">Resources</Link></li>
            <li><Link href="/connect" className="text-foreground/80 hover:text-primary">Connect</Link></li>
            <li><Link href="/archive" className="text-foreground/80 hover:text-primary">Archive</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border px-4 py-4 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs font-mono text-muted-foreground">
          <span>© 2026 Trevor Lam · All rights reserved.</span>
          <span>Built as an operations command center.</span>
        </div>
      </div>
    </footer>
  );
}
