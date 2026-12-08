"use client";
import { useEffect } from "react";
import { mountRing } from "@/components/ring";

// One progressive-enhancement pass for the whole page. Markup is complete and
// visible without it; this only adds reveal, scroll-linked motion, the sticky
// tour, spotlight, count-up and carousel controls, keyed by data attributes.
export default function Effects() {
  useEffect(() => {
    const root = document.documentElement;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const undo: (() => void)[] = [];

    // Scroll reveal. Elements come in as they enter the viewport and go out
    // again when they leave it, in the direction they left: `past` marks the
    // ones above the viewport so they never jump back into it while hidden.
    const targets = [
      ...document.querySelectorAll<HTMLElement>("[data-reveal]"),
    ];
    if (!reduce && "IntersectionObserver" in window) {
      for (const el of targets) {
        const b = el.getBoundingClientRect();
        if (b.top < innerHeight && b.bottom > 0) el.classList.add("in");
        else if (b.bottom <= 0) el.classList.add("past");
      }
      root.classList.add("js");
      const io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            const el = e.target as HTMLElement;
            const above = e.boundingClientRect.top < 0;
            el.classList.toggle("in", e.isIntersecting);
            el.classList.toggle("past", !e.isIntersecting && above);
          }
        },
        { rootMargin: "0px 0px -7% 0px", threshold: 0.06 },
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

    // Scroll-linked motion. `--p` runs from -1 (element just below the
    // viewport) through 0 (centred) to 1 (just above); CSS turns it into
    // parallax and tilt. Only elements near the viewport are updated, once
    // per frame. `--scroll` on the root is the page's own progress, 0..1.
    const scrubbed = [
      ...document.querySelectorAll<HTMLElement>("[data-scrub]"),
    ];
    if (!reduce && "IntersectionObserver" in window) {
      const live = new Set<HTMLElement>();
      let queued = 0;
      const update = () => {
        queued = 0;
        const vh = innerHeight;
        const max = root.scrollHeight - vh;
        root.style.setProperty(
          "--scroll",
          (max > 0 ? Math.min(scrollY / max, 1) : 0).toFixed(4),
        );
        for (const el of live) {
          const b = el.getBoundingClientRect();
          const p = (vh / 2 - (b.top + b.height / 2)) / (vh / 2 + b.height / 2);
          el.style.setProperty("--p", Math.max(-1, Math.min(1, p)).toFixed(3));
        }
      };
      const queue = () => {
        if (!queued) queued = requestAnimationFrame(update);
      };
      const io = new IntersectionObserver(
        (entries) => {
          for (const e of entries)
            if (e.isIntersecting) live.add(e.target as HTMLElement);
            else live.delete(e.target as HTMLElement);
          queue();
        },
        { rootMargin: "10% 0px" },
      );
      scrubbed.forEach((el) => io.observe(el));
      addEventListener("scroll", queue, { passive: true });
      addEventListener("resize", queue);
      root.classList.add("scrub");
      queue();
      undo.push(() => {
        io.disconnect();
        cancelAnimationFrame(queued);
        removeEventListener("scroll", queue);
        removeEventListener("resize", queue);
      });
    }

    // Sticky tour: on wide screens the screenshots of every story share one
    // pinned stage and cross-fade while the copy scrolls past. The story whose
    // copy is nearest the middle of the viewport is the one on stage.
    for (const tour of document.querySelectorAll<HTMLElement>("[data-tour]")) {
      const stories = [...tour.querySelectorAll<HTMLElement>(".story")];
      if (reduce || stories.length < 2) continue;
      const wide = matchMedia("(min-width: 981px) and (min-height: 600px)");
      let active = -1;
      let queued = 0;
      const pick = () => {
        queued = 0;
        if (!wide.matches) return;
        const mid = innerHeight * 0.52;
        let best = 0;
        let bestD = Infinity;
        stories.forEach((st, i) => {
          const copy = st.querySelector<HTMLElement>(".story-copy");
          if (!copy) return;
          const b = copy.getBoundingClientRect();
          const d = Math.abs(b.top + b.height / 2 - mid);
          if (d < bestD) {
            bestD = d;
            best = i;
          }
        });
        if (best === active) return;
        active = best;
        stories.forEach((st, i) => {
          st.classList.toggle("on", i === best);
          st.classList.toggle("before", i < best);
        });
        tour.style.setProperty("--step", String(best));
      };
      const queue = () => {
        if (!queued) queued = requestAnimationFrame(pick);
      };
      const mode = () => {
        tour.classList.toggle("tour-on", wide.matches);
        active = -1;
        queue();
      };
      mode();
      wide.addEventListener("change", mode);
      addEventListener("scroll", queue, { passive: true });
      addEventListener("resize", queue);
      undo.push(() => {
        wide.removeEventListener("change", mode);
        removeEventListener("scroll", queue);
        removeEventListener("resize", queue);
        cancelAnimationFrame(queued);
        tour.classList.remove("tour-on");
      });
    }

    // Feature deck: a card taller than the window sticks a little higher, so
    // its bottom edge is always reachable before the next card covers it.
    const deck = [...document.querySelectorAll<HTMLElement>(".stories .story")];
    if (deck.length) {
      const fit = () => {
        for (const card of deck) {
          const spare = innerHeight - card.offsetHeight - 16;
          card.style.setProperty("--fit", `${Math.round(spare)}px`);
        }
      };
      fit();
      const ro = new ResizeObserver(fit);
      for (const card of deck) ro.observe(card);
      addEventListener("resize", fit);
      undo.push(() => {
        ro.disconnect();
        removeEventListener("resize", fit);
        for (const card of deck) card.style.removeProperty("--fit");
      });
    }

    // App pages that have translations: the header buttons swap every text on
    // the page for the chosen language (texts in /apps/<slug>/l10n/<lang>.json)
    const picker = document.querySelector<HTMLElement>("[data-app-languages]");
    if (picker) {
      const base = picker.dataset.appLanguages!;
      const codes = [...picker.querySelectorAll<HTMLButtonElement>("button")];
      const known = codes.map((b) => b.dataset.lang!);
      const ATTRS = ["alt", "aria-label", "placeholder", "title"];
      const texts: [Text, string][] = [];
      const attrs: [Element, string, string][] = [];
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      for (let n = walker.nextNode(); n; n = walker.nextNode()) {
        const p = n.parentElement;
        if (!p || p.closest("script,style,[data-app-languages]")) continue;
        if (n.nodeValue && /\p{L}{2}/u.test(n.nodeValue))
          texts.push([n as Text, n.nodeValue]);
      }
      for (const el of document.querySelectorAll(ATTRS.map((a) => `[${a}]`).join(",")))
        for (const a of ATTRS) {
          const v = el.getAttribute(a);
          if (v) attrs.push([el, a, v]);
        }
      const title = document.title;
      const films = [
        ...document.querySelectorAll<HTMLVideoElement>("video[data-film]"),
      ].map((v) => ({
        v,
        poster: v.poster,
        sources: [...v.querySelectorAll("source")].map(
          (s) => [s, s.getAttribute("src")!] as const,
        ),
      }));
      const cache: Record<string, Record<string, string>> = { en: {} };
      let current = "en";
      // React owns <title> and writes the English one back after hydration
      let wantTitle = title;
      const titleWatch = new MutationObserver(() => {
        if (document.title !== wantTitle) document.title = wantTitle;
      });
      titleWatch.observe(document.head, { childList: true, subtree: true, characterData: true });
      undo.push(() => titleWatch.disconnect());
      const apply = async (lang: string, remember: boolean) => {
        if (!known.includes(lang)) return;
        try {
          cache[lang] ??= await (await fetch(`${base}/${lang}.json`)).json();
        } catch {
          return;
        }
        const d = cache[lang];
        const tr = (s: string) => {
          const core = s.replace(/\s+/g, " ").trim();
          const hit = d[core];
          if (hit === undefined) return s;
          return s.match(/^\s*/)![0] + hit + s.match(/\s*$/)![0];
        };
        for (const [n, en] of texts) n.nodeValue = tr(en);
        for (const [el, a, en] of attrs) el.setAttribute(a, tr(en));
        wantTitle = d[title] ?? title;
        document.title = wantTitle;
        document.documentElement.lang = lang;
        for (const b of codes)
          b.setAttribute("aria-pressed", String(b.dataset.lang === lang));
        for (const f of films) {
          const swap = (u: string) => u.replace(`-${current}`, `-${lang}`);
          const playing = !f.v.paused;
          f.v.poster = swap(f.v.poster);
          for (const [s] of f.sources) s.setAttribute("src", swap(s.getAttribute("src")!));
          if (current !== lang) {
            f.v.load();
            if (playing) f.v.play().catch(() => {});
          }
        }
        current = lang;
        if (remember)
          try {
            localStorage.setItem("esyapps-language", lang);
          } catch {}
      };
      const onPick = (e: Event) => {
        const b = (e.target as Element).closest<HTMLButtonElement>("button[data-lang]");
        if (b) apply(b.dataset.lang!, true);
      };
      picker.addEventListener("click", onPick);
      undo.push(() => picker.removeEventListener("click", onPick));
      // ?lang= (links from the old app sites), then the visitor's saved choice, then the browser
      let want: string | null = new URLSearchParams(location.search).get("lang");
      try {
        want ??= localStorage.getItem("esyapps-language");
      } catch {}
      want ??=
        (navigator.languages || [navigator.language])
          .map((l) => l.slice(0, 2).toLowerCase())
          .find((l) => known.includes(l)) ?? null;
      if (want && want !== "en") apply(want, false);
    }

    // The intro film plays muted while it is on screen; the button turns its sound on
    for (const film of document.querySelectorAll<HTMLVideoElement>(
      "video[data-film]",
    )) {
      const btn = film.parentElement?.querySelector<HTMLButtonElement>(
        "[data-film-sound]",
      );
      if (reduce) {
        film.controls = true;
        film.loop = false;
        continue;
      }
      let used = false;
      const toggle = () => {
        film.muted = !film.muted;
        if (!film.muted) {
          film.volume = 0.85;
          if (!used) film.currentTime = 0;
          used = true;
          film.play().catch(() => {});
        }
        btn?.setAttribute("aria-pressed", String(!film.muted));
      };
      if (btn) {
        btn.hidden = false;
        btn.addEventListener("click", toggle);
      }
      const io = new IntersectionObserver(
        ([e]) => {
          if (e.isIntersecting) film.play().catch(() => {});
          else film.pause();
        },
        { threshold: 0.3 },
      );
      io.observe(film);
      undo.push(() => {
        io.disconnect();
        btn?.removeEventListener("click", toggle);
      });
    }

    // Short looping clips play only while they are on screen
    const clips = [
      ...document.querySelectorAll<HTMLVideoElement>("video[data-clip]"),
    ];
    if (!reduce && clips.length && "IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            const v = e.target as HTMLVideoElement;
            if (e.isIntersecting) v.play().catch(() => {});
            else v.pause();
          }
        },
        { threshold: 0.35 },
      );
      for (const v of clips) {
        v.hidden = false;
        io.observe(v);
      }
      undo.push(() => io.disconnect());
    }

    // Cursor spotlight on cards
    const onMove = (e: PointerEvent) => {
      const card = (e.target as Element).closest?.<HTMLElement>("[data-spot]");
      if (!card) return;
      const b = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - b.left}px`);
      card.style.setProperty("--my", `${e.clientY - b.top}px`);
      // -1..1 across the card, for the tilt of the icon inside it
      card.style.setProperty(
        "--px",
        (((e.clientX - b.left) / b.width) * 2 - 1).toFixed(3),
      );
      card.style.setProperty(
        "--py",
        (((e.clientY - b.top) / b.height) * 2 - 1).toFixed(3),
      );
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    undo.push(() => document.removeEventListener("pointermove", onMove));

    // Header gets a solid backdrop once the page scrolls
    const onScroll = () => root.classList.toggle("scrolled", scrollY > 24);
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    undo.push(() => removeEventListener("scroll", onScroll));

    // The portfolio is a rotating ring
    for (const car of document.querySelectorAll<HTMLElement>("[data-ring]"))
      undo.push(mountRing(car, reduce));

    // Other carousels: arrows, drag-to-scroll, disabled state at the ends
    for (const car of document.querySelectorAll<HTMLElement>(
      "[data-carousel]:not([data-ring])",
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
