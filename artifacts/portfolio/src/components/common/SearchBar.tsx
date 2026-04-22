import { Search } from "lucide-react";
import { useLocation } from "wouter";
import { useState } from "react";

export function SearchBar() {
  const [, navigate] = useLocation();
  const [q, setQ] = useState("");

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        navigate(`/search${q ? `?q=${encodeURIComponent(q)}` : ""}`);
      }}
      className="relative w-full max-w-sm"
    >
      <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
      <input
        type="search"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Search portfolio..."
        className="w-full rounded-md border border-border bg-background py-1.5 pl-8 pr-16 text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary"
        aria-label="Search"
      />
      <kbd className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 rounded border border-border bg-muted px-1.5 py-0.5 text-[10px] font-mono text-muted-foreground">
        ⌘K
      </kbd>
    </form>
  );
}
