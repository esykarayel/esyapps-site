"use client";
import { useEffect } from "react";

// One progressive-enhancement pass for the whole page. Markup is complete and
// visible without it; this only adds reveal, spotlight, count-up and carousel
// controls, keyed by data attributes.
export default function Effects() {
  useEffect(() => {
    const root = document.documentElement;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const undo: (() => void)[] = [];

    // Scroll reveal
    const targets = [
      ...document.querySelectorAll<HTMLElement>("[data-reveal]"),
    ];
    if (!reduce && "IntersectionObserver" in window) {
      for (const el of targets) {
        const b = el.getBoundingClientRect();
        if (b.top < innerHeight && b.bottom > 0) el.classList.add("in");
      }
      root.classList.add("js");
      const io = new IntersectionObserver(
        (entries) => {
          for (const e of entries)
            if (e.isIntersecting) {
              e.target.classList.add("in");
              io.unobserve(e.target);
            }
        },
        { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
      );
      targets.forEach((el) => io.observe(el));
      undo.push(() => io.disconnect());
    }

    // Count-up numbers
    const counters = [
      ...document.querySelectorAll<HTMLElement>("[data-count]"),
    ];
    if (!reduce && "IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (!e.isIntersecting) continue;
            io.unobserve(e.target);
            const el = e.target as HTMLElement;
            const end = Number(el.dataset.count);
            if (!Number.isFinite(end) || end < 2) continue;
            const t0 = performance.now();
            const dur = 900 + Math.min(end, 500) * 2;
            const step = (now: number) => {
              const p = Math.min((now - t0) / dur, 1);
              el.textContent = String(Math.round(end * (1 - (1 - p) ** 3)));
              if (p < 1) requestAnimationFrame(step);
            };
            requestAnimationFrame(step);
          }
        },
        { threshold: 0.6 },
      );
      counters.forEach((el) => io.observe(el));
      undo.push(() => io.disconnect());
    }

    // Cursor spotlight on cards
    const onMove = (e: PointerEvent) => {
      const card = (e.target as Element).closest?.<HTMLElement>("[data-spot]");
      if (!card) return;
      const b = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - b.left}px`);
      card.style.setProperty("--my", `${e.clientY - b.top}px`);
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    undo.push(() => document.removeEventListener("pointermove", onMove));

    // Header gets a solid backdrop once the page scrolls
    const onScroll = () => root.classList.toggle("scrolled", scrollY > 24);
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    undo.push(() => removeEventListener("scroll", onScroll));

    // Carousels: arrows, drag-to-scroll, disabled state at the ends
    for (const car of document.querySelectorAll<HTMLElement>(
      "[data-carousel]",
    )) {
      const track = car.querySelector<HTMLElement>("[data-track]");
      if (!track) continue;
      const prev = car.querySelector<HTMLButtonElement>("[data-prev]");
      const next = car.querySelector<HTMLButtonElement>("[data-next]");
      const stepSize = () => {
        const card = track.firstElementChild as HTMLElement | null;
        const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
        return card ? card.offsetWidth + gap : track.clientWidth * 0.8;
      };
      const go = (dir: number) =>
        track.scrollBy({
          left: dir * stepSize(),
          behavior: reduce ? "auto" : "smooth",
        });
      const sync = () => {
        const max = track.scrollWidth - track.clientWidth - 2;
        if (prev) prev.disabled = track.scrollLeft <= 2;
        if (next) next.disabled = track.scrollLeft >= max;
      };
      const onPrev = () => go(-1);
      const onNext = () => go(1);
      prev?.addEventListener("click", onPrev);
      next?.addEventListener("click", onNext);
      track.addEventListener("scroll", sync, { passive: true });
      addEventListener("resize", sync);
      sync();
      const onKey = (e: KeyboardEvent) => {
        if (e.key === "ArrowRight") go(1);
        else if (e.key === "ArrowLeft") go(-1);
        else return;
        e.preventDefault();
      };
      track.addEventListener("keydown", onKey);

      let down = false;
      let moved = 0;
      let startX = 0;
      let startLeft = 0;
      const onDown = (e: PointerEvent) => {
        if (e.pointerType !== "mouse" || e.button !== 0) return;
        down = true;
        moved = 0;
        startX = e.clientX;
        startLeft = track.scrollLeft;
      };
      const onDrag = (e: PointerEvent) => {
        if (!down) return;
        const dx = e.clientX - startX;
        moved = Math.max(moved, Math.abs(dx));
        if (moved > 6) {
          track.classList.add("dragging");
          track.scrollLeft = startLeft - dx;
        }
      };
      const onUp = () => {
        if (!down) return;
        down = false;
        // keep the class through the click that follows so it can be cancelled
        setTimeout(() => track.classList.remove("dragging"), 0);
      };
      const onClick = (e: MouseEvent) => {
        if (moved > 6) {
          e.preventDefault();
          e.stopPropagation();
          moved = 0;
        }
      };
      const noDrag = (e: Event) => e.preventDefault();
      track.addEventListener("pointerdown", onDown);
      addEventListener("pointermove", onDrag);
      addEventListener("pointerup", onUp);
      track.addEventListener("click", onClick, true);
      track.addEventListener("dragstart", noDrag);
      undo.push(() => {
        prev?.removeEventListener("click", onPrev);
        next?.removeEventListener("click", onNext);
        track.removeEventListener("scroll", sync);
        removeEventListener("resize", sync);
        track.removeEventListener("keydown", onKey);
        track.removeEventListener("pointerdown", onDown);
        removeEventListener("pointermove", onDrag);
        removeEventListener("pointerup", onUp);
        track.removeEventListener("click", onClick, true);
        track.removeEventListener("dragstart", noDrag);
      });
    }
    return () => undo.forEach((f) => f());
  }, []);
  return null;
}
