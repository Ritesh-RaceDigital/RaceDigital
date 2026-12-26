import { Pause, Play } from "lucide-react";
import { useEffect, useState } from "react";

const EVENT = "rd-motion-change";
const isPaused = () => document.documentElement.dataset.motion === "paused";

/**
 * Pauses or resumes every looping animation on the page (see [data-motion="paused"] in
 * styles.css). All instances stay in sync. Hidden when the visitor's device already asks for
 * reduced motion, because nothing loops then.
 */
export function MotionToggle({ className = "" }: { className?: string }) {
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const sync = () => setPaused(isPaused());
    sync();
    window.addEventListener(EVENT, sync);
    return () => window.removeEventListener(EVENT, sync);
  }, []);

  const toggle = () => {
    document.documentElement.dataset.motion = isPaused() ? "running" : "paused";
    window.dispatchEvent(new Event(EVENT));
  };

  const Icon = paused ? Play : Pause;

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={paused ? "Play animations" : "Pause animations"}
      className={`grid size-9 shrink-0 cursor-pointer place-items-center rounded-full border border-current/60 transition-opacity hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current motion-reduce:hidden ${className}`}
    >
      <Icon className="size-3.5" strokeWidth={2.2} aria-hidden />
    </button>
  );
}
