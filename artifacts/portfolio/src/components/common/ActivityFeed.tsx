import { activities } from "@/data/activity";
import { Link } from "wouter";
import { BookOpen, Flag, FolderKanban, GraduationCap } from "lucide-react";

const ICONS = {
  publication: BookOpen,
  milestone: Flag,
  project: FolderKanban,
  learning: GraduationCap,
};

export function ActivityFeed() {
  return (
    <ol className="space-y-4">
      {activities.map((a) => {
        const Icon = ICONS[a.type];
        const content = (
          <div className="group flex gap-3 rounded-md border border-transparent p-3 hover:border-card-border hover-elevate">
            <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-secondary text-foreground">
              <Icon className="h-4 w-4" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  {a.type}
                </span>
                <span className="font-mono text-[10px] text-muted-foreground tabular-nums">
                  {a.date}
                </span>
              </div>
              <div className="mt-0.5 text-sm font-medium leading-snug">{a.title}</div>
              <p className="mt-0.5 text-xs text-muted-foreground leading-relaxed">{a.description}</p>
            </div>
          </div>
        );
        return (
          <li key={a.id}>
            {a.link ? <Link href={a.link}>{content}</Link> : content}
          </li>
        );
      })}
    </ol>
  );
}
