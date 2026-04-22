import { ShieldCheck } from "lucide-react";

export function TrustBadge({ label }: { label: string }) {
  return (
    <div className="inline-flex items-center gap-2 rounded-md border border-card-border bg-card px-3 py-1.5">
      <ShieldCheck className="h-3.5 w-3.5 text-primary" />
      <span className="text-xs font-medium">{label}</span>
    </div>
  );
}
