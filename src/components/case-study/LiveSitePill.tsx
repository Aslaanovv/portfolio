import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { ExternalLink } from "lucide-react";

interface LiveSitePillProps {
  url: string;
  /** Project name, used for the accessible label. */
  title: string;
  /** Scroll distance (px) after which the pill appears. */
  threshold?: number;
}

/**
 * Floating shortcut to the live project, pinned bottom-right.
 * Appears once the visitor scrolls past the hero so the destination is
 * always one tap away, and never blocks the page while hidden.
 */
export function LiveSitePill({ url, title, threshold = 420 }: LiveSitePillProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > threshold);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);

  return (
    <motion.a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Open the live ${title} site`}
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      initial={false}
      animate={{
        opacity: visible ? 1 : 0,
        y: visible ? 0 : 16,
        pointerEvents: visible ? "auto" : "none",
      }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="fixed bottom-5 right-4 z-40 inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-xl shadow-black/40 backdrop-blur motion-safe:transition-transform hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-background md:bottom-8 md:right-8"
    >
      <ExternalLink aria-hidden="true" className="h-4 w-4" />
      <span className="hidden sm:inline">Live site</span>
      <span className="sm:hidden">Live</span>
    </motion.a>
  );
}
