import { ArrowDownRight, ArrowUpRight, Minus } from "lucide-react";
import { cn } from "@/lib/utils";

interface MetricCardProps {
  label: string;
  value: string;
  description?: string;
  trend?: "up" | "down" | "neutral";
  delta?: string;
  group?: string;
}

export function MetricCard({ label, value, description, trend, delta, group }: MetricCardProps) {
  const TrendIcon = trend === "up" ? ArrowUpRight : trend === "down" ? ArrowDownRight : Minus;
  const trendColor =
    trend === "up"
      ? "text-emerald-500"
      : trend === "down"
        ? "text-emerald-500"
        : "text-muted-foreground";

  return (
    <div className="group relative overflow-hidden rounded-lg border border-card-border bg-card p-5 transition-all hover-elevate">
      {group && (
        <div className="mb-2 font-mono text-[10px] uppercase tracking-[0.15em] text-muted-foreground">
          {group}
        </div>
      )}
      <div className="flex items-baseline justify-between gap-3">
        <div className="font-mono text-3xl font-semibold tabular-nums tracking-tight">
          {value}
        </div>
        {trend && delta && (
          <div className={cn("flex items-center gap-0.5 text-xs font-mono", trendColor)}>
            <TrendIcon className="h-3.5 w-3.5" />
            <span>{delta}</span>
          </div>
        )}
      </div>
      <div className="mt-2 text-sm font-medium text-foreground">{label}</div>
      {description && (
        <div className="mt-1 text-xs text-muted-foreground leading-relaxed">{description}</div>
      )}
      <div className="absolute inset-x-0 bottom-0 h-0.5 bg-gradient-to-r from-primary/0 via-primary/40 to-primary/0 opacity-0 transition-opacity group-hover:opacity-100" />
    </div>
  );
}
