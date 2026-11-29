import { Link } from "wouter";
import { ArrowLeft, ExternalLink } from "lucide-react";

interface CaseStudyTopBarProps {
  title: string;
  liveUrl?: string;
}

/**
 * Slim navigation strip shown at the very top of every case study.
 * Always gives the visitor a way back to the project index, and a direct
 * link to the live site when one exists.
 */
export function CaseStudyTopBar({ title, liveUrl }: CaseStudyTopBarProps) {
  return (
    <div className="sticky top-[80px] z-40 w-full border-b border-border/40 bg-background/95 backdrop-blur-md md:top-[88px]">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-3 px-4 py-3 md:px-8">
        <Link
          href="/projects"
          className="group inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4 focus-visible:ring-offset-background rounded-sm"
        >
          <ArrowLeft
            aria-hidden="true"
            className="h-3.5 w-3.5 motion-safe:transition-transform motion-safe:group-hover:-translate-x-1"
          />
          All projects
        </Link>

        <div className="flex min-w-0 items-center gap-3">
          <span className="hidden truncate text-[11px] text-muted-foreground/60 lg:block">{title}</span>
          {liveUrl && (
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open the live ${title} site`}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-[11px] font-semibold text-foreground/80 transition-colors hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              Live site
              <ExternalLink aria-hidden="true" className="h-3 w-3" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
