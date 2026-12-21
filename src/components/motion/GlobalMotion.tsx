"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/*
 * Site-wide micro-interactions, applied by delegation so every section gets them without
 * per-component wiring:
 *  - Magnetic: primary/outline buttons lean toward the pointer.
 *  - Velocity tilt: cards tilt with the pointer's direction and speed, then settle.
 *  - Skeleton handoff: images shimmer while loading, then fade in.
 *  - Origin-aware dialogs: a dialog grows from the point that opened it.
 * Uses the individual `translate` / `rotate` / `scale` CSS properties, so it never fights a
 * component's own `transform`. Mouse only; everything is off for prefers-reduced-motion and /admin.
 */

const BUTTONS = ".cssbuttons-io, .cssbuttons-io-outline";
const CARD_HINT = '[class*="rounded-2xl"], [class*="rounded-3xl"], [class*="rounded-[1."], [class*="rounded-[2"], article';
const NO_TILT = "header, footer, nav, form, [role=dialog], [role=alertdialog], [data-no-tilt], .ro-stage, .ro-stage-flat, iframe, video";

type Tilt = { el: HTMLElement; rx: number; ry: number; tx: number; ty: number };

export function GlobalMotion() {
  const pathname = usePathname();
  const off = pathname.startsWith("/admin");

  useEffect(() => {
    if (off) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cleanups: (() => void)[] = [];

    /* ---------- Skeleton handoff (all images) ---------- */
    const watchImg = (img: HTMLImageElement) => {
      if (img.dataset.roImg || img.closest("[data-no-skeleton]")) return;
      img.dataset.roImg = "1";
      if (img.complete && img.naturalWidth > 0) return;
      const src = img.currentSrc || img.src || "";
      if (src.includes(".svg") || (img.width > 0 && img.width < 90)) return;
      img.classList.add("ro-img-pending");
      const done = () => {
        img.classList.remove("ro-img-pending");
        if (!reduce) img.animate([{ opacity: 0.35, filter: "blur(6px)" }, { opacity: 1, filter: "blur(0)" }], { duration: 450, easing: "ease-out" });
      };
      img.addEventListener("load", done, { once: true });
      img.addEventListener("error", () => img.classList.remove("ro-img-pending"), { once: true });
    };
    document.querySelectorAll("img").forEach(watchImg);

    /* ---------- Origin-aware dialogs ---------- */
    let lastX = window.innerWidth / 2;
    let lastY = window.innerHeight / 2;
    const onDown = (e: PointerEvent) => {
      lastX = e.clientX;
      lastY = e.clientY;
    };
    window.addEventListener("pointerdown", onDown, true);
    cleanups.push(() => window.removeEventListener("pointerdown", onDown, true));

    const openDialog = (el: HTMLElement) => {
      if (reduce || el.dataset.roDialog) return;
      el.dataset.roDialog = "1";
      const r = el.getBoundingClientRect();
      if (r.width === 0 || r.width * r.height > window.innerWidth * window.innerHeight * 0.8) return;
      el.style.transformOrigin = `${lastX - r.left}px ${lastY - r.top}px`;
      el.animate([{ scale: "0.82", opacity: 0 }, { scale: "1", opacity: 1 }], { duration: 300, easing: "cubic-bezier(0.2, 0.9, 0.25, 1.1)" });
    };

    const mo = new MutationObserver((records) => {
      for (const rec of records) {
        rec.addedNodes.forEach((n) => {
          if (!(n instanceof HTMLElement)) return;
          if (n instanceof HTMLImageElement) watchImg(n);
          n.querySelectorAll?.("img").forEach(watchImg);
          const dlg = n.matches?.("[role=dialog], [role=alertdialog]") ? n : n.querySelector?.<HTMLElement>("[role=dialog], [role=alertdialog]");
          if (dlg) openDialog(dlg);
        });
      }
    });
    mo.observe(document.body, { childList: true, subtree: true });
    cleanups.push(() => mo.disconnect());

    if (reduce) return () => cleanups.forEach((c) => c());

    /* ---------- Magnetic buttons + velocity tilt ---------- */
    let magnet: HTMLElement | null = null;
    let tilt: Tilt | null = null;
    const settling = new Set<Tilt>();
    let prev: { x: number; y: number; t: number } | null = null;
    let idle: ReturnType<typeof setTimeout> | null = null;
    let raf = 0;

    const findCard = (start: Element): HTMLElement | null => {
      if (start.closest(NO_TILT)) return null;
      let best: HTMLElement | null = null;
      let node: Element | null = start;
      while (node && node !== document.body) {
        if (node instanceof HTMLElement && node.matches(CARD_HINT) && !node.matches(BUTTONS)) {
          const r = node.getBoundingClientRect();
          if (r.width >= 200 && r.width <= 760 && r.height >= 140 && r.height <= 720 && !node.querySelector("input, textarea, select, iframe, video")) best = node;
        }
        node = node.parentElement;
      }
      return best;
    };

    const frame = () => {
      raf = 0;
      let active = false;
      const step = (t: Tilt, release: boolean) => {
        if (release) {
          t.tx = 0;
          t.ty = 0;
        }
        t.rx += (t.tx - t.rx) * 0.16;
        t.ry += (t.ty - t.ry) * 0.16;
        const mag = Math.hypot(t.rx, t.ry);
        if (mag < 0.05 && t.tx === 0 && t.ty === 0) {
          t.el.style.rotate = "";
          return false;
        }
        t.el.style.rotate = `${t.rx.toFixed(3)} ${t.ry.toFixed(3)} 0 ${mag.toFixed(2)}deg`;
        return true;
      };
      if (tilt && step(tilt, false)) active = true;
      settling.forEach((t) => {
        if (step(t, true)) active = true;
        else settling.delete(t);
      });
      if (active) raf = requestAnimationFrame(frame);
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(frame);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const target = e.target as Element | null;
      if (!target?.closest) return;

      // Magnetic
      const btn = target.closest<HTMLElement>(BUTTONS);
      const m = btn && !btn.closest("[data-magnetic]") ? btn : null;
      if (magnet && magnet !== m) {
        magnet.style.translate = "";
        magnet = null;
      }
      if (m) {
        magnet = m;
        const r = m.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) * 0.25;
        const dy = (e.clientY - (r.top + r.height / 2)) * 0.35;
        m.style.translate = `${dx.toFixed(1)}px ${dy.toFixed(1)}px`;
      }

      // Velocity tilt
      const card = findCard(target);
      if (tilt && tilt.el !== card) {
        settling.add(tilt);
        tilt = null;
        prev = null;
        kick();
      }
      if (card) {
        if (!tilt) {
          const existing = [...settling].find((t) => t.el === card);
          if (existing) settling.delete(existing);
          tilt = existing ?? { el: card, rx: 0, ry: 0, tx: 0, ty: 0 };
          const parent = card.parentElement;
          if (parent && !parent.style.perspective) parent.style.perspective = "1100px";
        }
        const now = performance.now();
        if (prev) {
          const dt = Math.max(now - prev.t, 8);
          const vx = (e.clientX - prev.x) / dt;
          const vy = (e.clientY - prev.y) / dt;
          const clamp = (v: number) => Math.max(-5, Math.min(5, v));
          tilt.ty = clamp(vx * 3.5); // rotate around Y for horizontal motion
          tilt.tx = clamp(-vy * 3.5); // rotate around X for vertical motion
          kick();
        }
        prev = { x: e.clientX, y: e.clientY, t: now };
        if (idle) clearTimeout(idle);
        idle = setTimeout(() => {
          if (tilt) {
            tilt.tx = 0;
            tilt.ty = 0;
            kick();
          }
        }, 110);
      }
    };
    const onLeave = () => {
      if (magnet) magnet.style.translate = "";
      magnet = null;
      if (tilt) settling.add(tilt);
      tilt = null;
      prev = null;
      kick();
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    cleanups.push(() => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      if (raf) cancelAnimationFrame(raf);
      if (idle) clearTimeout(idle);
    });

    return () => cleanups.forEach((c) => c());
  }, [off, pathname]);

  return null;
}
