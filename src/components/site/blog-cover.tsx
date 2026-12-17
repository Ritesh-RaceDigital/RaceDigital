import { BarChart3, LayoutTemplate, Megaphone, MousePointerClick, PenTool, Search } from "lucide-react";
import type { LucideIcon } from "lucide-react";

const icons: Record<string, LucideIcon> = {
  SEO: Search,
  PPC: MousePointerClick,
  "Paid Social": Megaphone,
  Content: PenTool,
  Analytics: BarChart3,
  "Web Design": LayoutTemplate,
};

/**
 * Original branded cover for a blog post (replaces stock photos): category icon on the site's
 * warm gradient. `className` sets the aspect ratio and radius; `compact` shrinks it for list rows.
 */
export function BlogCover({
  category,
  title,
  className = "aspect-[16/9] rounded-3xl",
  compact = false,
}: {
  category: string;
  title: string;
  className?: string;
  compact?: boolean;
}) {
  const Icon = icons[category] ?? Search;
  return (
    <div
      role="img"
      aria-label={`${category}: ${title}`}
      className={`relative flex w-full items-center justify-center overflow-hidden border border-border bg-gradient-to-br from-g-yellow-soft via-background to-g-blue-soft ${className}`}
    >
      <span className="pointer-events-none absolute -left-16 -top-20 size-72 rounded-full bg-g-blue/10 blur-3xl" />
      <span className="pointer-events-none absolute -bottom-24 -right-10 size-80 rounded-full bg-g-blue/15 blur-3xl" />
      <span className="pointer-events-none absolute inset-4 rounded-[1rem] border border-g-blue/10 sm:inset-6" />
      <div className="relative flex flex-col items-center gap-3">
        <span
          className={`flex items-center justify-center rounded-3xl border border-white bg-background/80 text-g-blue shadow-[0_24px_60px_-24px_rgba(242,101,34,0.7)] backdrop-blur-md ${
            compact ? "size-14" : "size-20 sm:size-28"
          }`}
        >
          <Icon className={compact ? "size-6" : "size-9 sm:size-12"} strokeWidth={1.75} />
        </span>
        <span className="font-display text-[0.65rem] font-semibold uppercase tracking-[0.28em] text-g-blue-ink">
          {category}
        </span>
      </div>
    </div>
  );
}
