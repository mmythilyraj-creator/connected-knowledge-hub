import type { ReactElement } from "react";
import { Link } from "@tanstack/react-router";
import { Compass, Sparkles, Star, History, Lock } from "lucide-react";
import { cn } from "@/lib/utils";

const PATHS = [
  {
    id: "explore",
    label: "Explore the Bank",
    desc: "Domains & applications",
    icon: Compass,
    to: "/dashboard" as const,
  },
  {
    id: "discover",
    label: "Discover Knowledge",
    desc: "Ask in natural language",
    icon: Sparkles,
    to: "/discover" as const,
  },
  { id: "watch", label: "My Watchlist", desc: "Followed applications", icon: Star },
  { id: "recent", label: "Recent Explorations", desc: "Your exploration trail", icon: History },
];

export function Pathways({ active }: { active: "explore" | "discover" }): ReactElement {
  return (
    <div role="tablist" aria-label="Pathways" className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
      {PATHS.map((p) => {
        const on = p.id === active;
        const inner = (
          <>
            <span
              className={cn(
                "flex size-7 shrink-0 items-center justify-center rounded-lg border shadow-raised",
                on
                  ? "border-sidebar-accent-foreground/25 bg-sidebar-accent-foreground/15 text-sidebar-accent-foreground"
                  : "border-sidebar-border bg-sidebar-accent text-sidebar-primary",
              )}
            >
              <p.icon className="size-3.5" />
            </span>
            <span className="min-w-0">
              <span
                className={cn(
                  "block truncate text-[13px] leading-tight font-semibold",
                  on ? "text-sidebar-accent-foreground" : "text-sidebar-foreground",
                )}
              >
                {p.label}
              </span>
              <span
                className={cn(
                  "block truncate text-[11px] leading-tight",
                  on ? "text-sidebar-accent-foreground/85" : "text-sidebar-foreground/80",
                )}
              >
                {p.to ? p.desc : "Coming soon"}
              </span>
            </span>
            {p.id === "explore" && on && (
              <span className="ml-auto shrink-0 rounded-full bg-sidebar-accent-foreground/20 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-sidebar-accent-foreground">
                Default
              </span>
            )}
            {!p.to && <Lock className="ml-auto size-3.5 shrink-0 text-sidebar-primary/80" />}
          </>
        );
        const cls = cn(
          "flex items-center gap-2.5 rounded-xl border p-2.5 text-left transition-all duration-200",
          on
            ? "border-ring-active bg-sidebar-active text-sidebar-accent-foreground shadow-active"
            : p.to
              ? "border-sidebar-border bg-sidebar text-sidebar-foreground shadow-raised hover:-translate-y-0.5 hover:border-sidebar-primary/60 hover:bg-sidebar-accent active:translate-y-0 active:shadow-none"
              : "cursor-not-allowed border-dashed border-sidebar-border bg-sidebar/90 text-sidebar-foreground",
        );
        return p.to ? (
          <Link key={p.id} to={p.to} role="tab" aria-selected={on} className={cls}>
            {inner}
          </Link>
        ) : (
          <div key={p.id} role="tab" aria-selected={false} aria-disabled="true" className={cls}>
            {inner}
          </div>
        );
      })}
    </div>
  );
}
