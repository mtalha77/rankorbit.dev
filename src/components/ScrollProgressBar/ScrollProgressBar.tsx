"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { getScrollRoot } from "@/components/SmoothScroll/scroll-root";

/**
 * Top progress bar synced to page scroll — click/drag seeks smoothly.
 * Mounted outside Lenis so `fixed` stays on the real viewport (desktop + mobile).
 */
export function ScrollProgressBar() {
  const trackRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let target: HTMLElement | null = null;
    let raf = 0;

    const sync = () => {
      const root = getScrollRoot();
      if (!root) {
        setProgress(0);
        return;
      }
      const max = root.scrollHeight - root.clientHeight;
      setProgress(max > 0 ? root.scrollTop / max : 0);
    };

    const attach = () => {
      const root = getScrollRoot();
      if (!root) {
        raf = requestAnimationFrame(attach);
        return;
      }
      target = root;
      sync();
      root.addEventListener("scroll", sync, { passive: true });
    };

    attach();
    return () => {
      cancelAnimationFrame(raf);
      target?.removeEventListener("scroll", sync);
    };
  }, []);

  const ratioFromClientX = useCallback((clientX: number) => {
    const track = trackRef.current;
    if (!track) return 0;
    const rect = track.getBoundingClientRect();
    return Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
  }, []);

  const seekToClientX = useCallback(
    (clientX: number, { dragging }: { dragging: boolean }) => {
      const root = getScrollRoot();
      if (!root) return;
      const ratio = ratioFromClientX(clientX);
      const max = root.scrollHeight - root.clientHeight;
      root.scrollTo({
        top: ratio * max,
        behavior: dragging ? "auto" : "smooth",
      });
    },
    [ratioFromClientX],
  );

  const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    draggingRef.current = true;
    event.currentTarget.setPointerCapture(event.pointerId);
    seekToClientX(event.clientX, { dragging: false });
  };

  const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    seekToClientX(event.clientX, { dragging: true });
  };

  const endDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    try {
      event.currentTarget.releasePointerCapture(event.pointerId);
    } catch {
      /* already released */
    }
  };

  // Hide track at page top so it doesn't read as a header border.
  const visible = progress > 0.002;

  return (
    <div
      className={[
        "pointer-events-none fixed inset-x-0 top-0 z-[60] h-1 w-full transition-opacity duration-200",
        visible ? "opacity-100" : "opacity-0",
      ].join(" ")}
      aria-hidden={!visible}
    >
      <div
        ref={trackRef}
        role="scrollbar"
        aria-orientation="horizontal"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(progress * 100)}
        aria-label="Page scroll"
        tabIndex={visible ? 0 : -1}
        className={[
          "absolute inset-x-0 top-0 h-1 touch-none bg-zinc-900/10 dark:bg-white/10",
          visible ? "pointer-events-auto cursor-pointer" : "pointer-events-none",
        ].join(" ")}
        onPointerDown={visible ? onPointerDown : undefined}
        onPointerMove={visible ? onPointerMove : undefined}
        onPointerUp={visible ? endDrag : undefined}
        onPointerCancel={visible ? endDrag : undefined}
      >
        <div
          className="h-full origin-left will-change-transform"
          style={{
            transform: `scaleX(${progress})`,
            backgroundImage:
              "linear-gradient(90deg, #86EFAC 0%, #04e885 45%, #049B56 100%)",
          }}
        />
      </div>
    </div>
  );
}
