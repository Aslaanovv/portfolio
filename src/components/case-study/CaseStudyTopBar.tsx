import { useEffect, useState } from "react";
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
 *
 * It pins directly under the fixed navbar — the offset is measured from the
 * real navbar element, so there is never a seam when the navbar shrinks on
 * scroll or the breakpoint changes.
 */
export function CaseStudyTopBar({ title, liveUrl }: CaseStudyTopBarProps) {
  const [navHeight, setNavHeight] = useState(0);

  useEffect(() => {
    const nav = document.querySelector<HTMLElement>('[data-testid="navbar"]');
    if (!nav) return;

    const update = () => setNavHeight(nav.getBoundingClientRect().height);
    update();

    const observer = new ResizeObserver(update);
    observer.observe(nav);
    window.addEventListener("scroll", update, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
    };
  }, []);

  return (
    <div
      style={{ top: navHeight }}
      className="sticky z-40 w-full border-b border-white/10 bg-background/95 shadow-[0_1px_0_0_rgba(255,255,255,0.04),0_12px_32px_-24px_rgba(0,0,0,0.9)] backdrop-blur-2xl backdrop-saturate-150"
    >
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-3 px-4 py-3 md:px-8">
        <Link
          href="/projects"
          className="group inline-flex items-center gap-2 rounded-sm text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4 focus-visible:ring-offset-background"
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
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-[11px] font-semibold text-foreground/90 transition-colors hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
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
