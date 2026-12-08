// The portfolio carousel as a rotating ring: cards stand on a cylinder, the
// front one faces the viewer and the rest recede to the sides and behind.
// Progressive enhancement over the plain scrolling row in the markup: this
// only runs when scripts do, and adds `ring-on` to the section.

const TAU = Math.PI * 2;
/** how much smaller a card at the side of the ring is than the front one */
const GROW = 0.1;
/** how far (px) the front card steps out of the ring towards the viewer */
const LIFT = 90;
// The front card sits exactly on the screen plane at scale 1, so its text and
// icon are drawn at native resolution; every other card is only ever smaller.
/** seconds for the ring to drift from one card to the next on its own */
const DRIFT = 6;

export function mountRing(car: HTMLElement, reduce: boolean): () => void {
  const track = car.querySelector<HTMLElement>("[data-track]");
  if (!track) return () => {};
  const slides = [...track.children] as HTMLElement[];
  const n = slides.length;
  if (n < 5) return () => {};
  const prev = car.querySelector<HTMLButtonElement>("[data-prev]");
  const next = car.querySelector<HTMLButtonElement>("[data-next]");
  const count = car.querySelector<HTMLElement>("[data-ring-count]");
  const step = TAU / n;
  /** signed shortest distance, in cards, from the front to card i */
  const offset = (i: number, at: number) => {
    const d = (((i - at) % n) + n) % n;
    return d > n / 2 ? d - n : d;
  };

  let pos = 0; // the (fractional) card index now at the front
  let goal = 0;
  let r = 600;
  let phone = false;
  let front = -1;
  let raf = 0;
  let last = 0;
  let visible = false;
  let hover = false;
  let focused = false;
  let dragging = false;
  let holdUntil = 0;
  let steer = 0; // cards per second, from where the mouse is over the ring

  car.classList.add("ring-on");
  if (prev) prev.disabled = false;
  if (next) next.disabled = false;

  const measure = () => {
    const W = track.clientWidth;
    const w = slides[0].offsetWidth || 300;
    phone = W < 720;
    // a true circle: every card stands on it at the same radius
    r = phone ? Math.max(W * 0.78, w * 0.95) : Math.min(W * 0.56, w * 2.7);
  };

  const render = () => {
    let best = 0;
    let bestD = Infinity;
    for (let i = 0; i < n; i++) {
      const d = offset(i, pos);
      const a = d * step;
      const cos = Math.cos(a);
      const sin = Math.sin(a);
      const el = slides[i];
      // every card keeps facing the viewer wherever it is on the circle; the
      // one coming round to the front steps out of the ring and grows, like a
      // card dealt towards you, and sinks back as the next one takes its place
      const near = Math.pow(Math.max(cos, 0), 6);
      el.style.transform = `translate3d(${(sin * r).toFixed(1)}px,0,${((cos - 1) * r - (phone ? 0 : (1 - near) * LIFT)).toFixed(1)}px) scale(${(1 - (1 - near) * (phone ? 0.08 : GROW)).toFixed(4)})`;
      el.style.zIndex = String(Math.round(cos * 100) + 100);
      // cards dim as they recede; on phones the far ones leave the stage
      el.style.setProperty("--dim", ((1 - cos) * 0.36).toFixed(3));
      const far = Math.abs(d);
      el.style.opacity = phone
        ? String(Math.max(0, Math.min(1, 2.4 - far * 1.1)))
        : "";
      el.style.pointerEvents = phone && far > 1.6 ? "none" : "";
      el.classList.toggle("near", far < 1.6);
      if (far < bestD) {
        bestD = far;
        best = i;
      }
    }
    if (best !== front) {
      if (front >= 0) {
        slides[front].classList.remove("front");
        slides[front].firstElementChild?.removeAttribute("aria-current");
      }
      front = best;
      slides[front].classList.add("front");
      slides[front].firstElementChild?.setAttribute("aria-current", "true");
      if (count)
        count.textContent = `${String(front + 1).padStart(2, "0")} / ${String(n).padStart(2, "0")}`;
    }
  };

  const drifting = (now: number) =>
    !reduce && visible && !hover && !focused && !dragging && now > holdUntil;

  const tick = (now: number) => {
    raf = 0;
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    const auto = drifting(now);
    if (auto) goal += dt / DRIFT;
    // the mouse steers the ring: towards a card at the side and the ring
    // turns to bring it round, faster the further out the pointer is
    if (steer && hover && !dragging && !focused) goal += steer * dt;
    if (!dragging) pos += (goal - pos) * (1 - Math.exp(-dt * 7));
    if (Math.abs(goal - pos) < 0.0005) pos = goal;
    render();
    if (!visible || document.hidden) return;
    // keep the loop alive while something moves, or until the hold runs out
    if (
      auto ||
      dragging ||
      pos !== goal ||
      (steer && hover) ||
      (!reduce && now <= holdUntil)
    )
      raf = requestAnimationFrame(tick);
  };
  const kick = () => {
    if (raf || !visible) return;
    last = performance.now();
    raf = requestAnimationFrame(tick);
  };
  /** stop on the card nearest the front */
  const settle = () => {
    goal = Math.round(pos);
    kick();
  };
  const turnTo = (target: number) => {
    goal = target;
    holdUntil = performance.now() + 7000;
    if (reduce) {
      pos = goal;
      render();
      // a short fade stands in for the rotation
      track.animate?.([{ opacity: 0.35 }, { opacity: 1 }], { duration: 220 });
    } else kick();
  };
  const go = (dir: number) => turnTo(Math.round(goal) + dir);

  const onPrev = () => go(-1);
  const onNext = () => go(1);
  prev?.addEventListener("click", onPrev);
  next?.addEventListener("click", onNext);

  const onKey = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight") go(1);
    else if (e.key === "ArrowLeft") go(-1);
    else if (e.key === "Home") turnTo(Math.round(pos) + offset(0, pos));
    else if (e.key === "End") turnTo(Math.round(pos) + offset(n - 1, pos));
    else return;
    e.preventDefault();
  };
  track.addEventListener("keydown", onKey);

  const slideOf = (target: EventTarget | null) => {
    const li = (target as Element | null)?.closest?.(".app-slide");
    return li ? slides.indexOf(li as HTMLElement) : -1;
  };
  // focusing a card (Tab) turns it to the front, so focus is never hidden
  const onFocusIn = (e: FocusEvent) => {
    // keyboard focus pauses the drift for as long as it stays in the section;
    // a mouse click on an arrow only holds it for a few seconds (turnTo)
    focused = (e.target as Element).matches?.(":focus-visible") ?? true;
    const i = slideOf(e.target);
    if (i < 0) return settle();
    const at = Math.round(pos);
    turnTo(at + offset(i, at));
  };
  const onFocusOut = (e: FocusEvent) => {
    if (car.contains(e.relatedTarget as Node | null)) return;
    focused = false;
    kick();
  };
  car.addEventListener("focusin", onFocusIn);
  car.addEventListener("focusout", onFocusOut);

  /** middle share of the ring where the mouse leaves it at rest */
  const REST = 0.2;
  const onSteer = (e: PointerEvent) => {
    if (e.pointerType !== "mouse" || reduce || phone) return;
    const box = track.getBoundingClientRect();
    const x = ((e.clientX - box.left) / box.width) * 2 - 1; // -1 … 1
    const out = Math.max(0, (Math.abs(x) - REST) / (1 - REST));
    const next = Math.sign(x) * Math.pow(Math.min(out, 1), 1.5) * 1.15;
    if (steer && !next) settle(); // back over the middle: stop on a card
    steer = next;
    if (steer) kick();
  };
  const onEnter = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    hover = true;
    onSteer(e);
    if (!steer) settle();
  };
  const onLeave = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    hover = false;
    steer = 0;
    settle();
  };
  track.addEventListener("pointermove", onSteer);
  track.addEventListener("pointerenter", onEnter);
  track.addEventListener("pointerleave", onLeave);

  // drag / swipe
  let down = false;
  let moved = 0;
  let startX = 0;
  let startPos = 0;
  let lastX = 0;
  let lastT = 0;
  let speed = 0; // cards per second
  let pointerId = -1;
  const perCard = () => Math.max(120, r * Math.sin(step));
  const onDown = (e: PointerEvent) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    down = true;
    moved = 0;
    speed = 0;
    startX = lastX = e.clientX;
    lastT = e.timeStamp;
    startPos = pos;
    pointerId = e.pointerId;
  };
  const onDrag = (e: PointerEvent) => {
    if (!down || e.pointerId !== pointerId) return;
    const dx = e.clientX - startX;
    moved = Math.max(moved, Math.abs(dx));
    if (moved <= 6) return;
    if (!dragging) {
      dragging = true;
      track.classList.add("dragging");
      try {
        track.setPointerCapture(pointerId);
      } catch {}
    }
    const dt = Math.max(e.timeStamp - lastT, 1);
    speed =
      speed * 0.6 + ((-(e.clientX - lastX) / perCard()) * 1000 * 0.4) / dt;
    lastX = e.clientX;
    lastT = e.timeStamp;
    pos = goal = startPos - dx / perCard();
    kick();
  };
  const onUp = (e: PointerEvent) => {
    if (!down || e.pointerId !== pointerId) return;
    down = false;
    if (!dragging) return;
    dragging = false;
    const fling = Math.max(-3, Math.min(3, speed * 0.28));
    holdUntil = performance.now() + 6000;
    goal = Math.round(pos + fling);
    if (reduce) {
      pos = goal;
      render();
    } else kick();
    // keep the class through the click that follows so it can be cancelled
    setTimeout(() => track.classList.remove("dragging"), 0);
  };
  // a card that is not at the front comes to the front; the front one opens
  const onClick = (e: MouseEvent) => {
    if (moved > 6) {
      e.preventDefault();
      e.stopPropagation();
      moved = 0;
      return;
    }
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    const i = slideOf(e.target);
    if (i < 0 || Math.abs(offset(i, pos)) < 0.5) return;
    e.preventDefault();
    const at = Math.round(pos);
    turnTo(at + offset(i, at));
  };
  const noDrag = (e: Event) => e.preventDefault();
  track.addEventListener("pointerdown", onDown);
  addEventListener("pointermove", onDrag);
  addEventListener("pointerup", onUp);
  addEventListener("pointercancel", onUp);
  track.addEventListener("click", onClick, true);
  track.addEventListener("dragstart", noDrag);

  const io = new IntersectionObserver(
    ([entry]) => {
      visible = entry.isIntersecting;
      kick();
    },
    { rootMargin: "80px 0px" },
  );
  io.observe(track);
  const ro = new ResizeObserver(() => {
    measure();
    render();
  });
  ro.observe(track);
  const onVisibility = () => kick();
  document.addEventListener("visibilitychange", onVisibility);
  track.scrollLeft = 0;
  measure();
  render();

  return () => {
    cancelAnimationFrame(raf);
    io.disconnect();
    ro.disconnect();
    document.removeEventListener("visibilitychange", onVisibility);
    prev?.removeEventListener("click", onPrev);
    next?.removeEventListener("click", onNext);
    track.removeEventListener("keydown", onKey);
    car.removeEventListener("focusin", onFocusIn);
    car.removeEventListener("focusout", onFocusOut);
    track.removeEventListener("pointermove", onSteer);
    track.removeEventListener("pointerenter", onEnter);
    track.removeEventListener("pointerleave", onLeave);
    track.removeEventListener("pointerdown", onDown);
    removeEventListener("pointermove", onDrag);
    removeEventListener("pointerup", onUp);
    removeEventListener("pointercancel", onUp);
    track.removeEventListener("click", onClick, true);
    track.removeEventListener("dragstart", noDrag);
    car.classList.remove("ring-on");
    for (const el of slides) {
      for (const prop of [
        "transform",
        "z-index",
        "opacity",
        "pointer-events",
        "--dim",
      ])
        el.style.removeProperty(prop);
      el.classList.remove("near", "front");
      el.firstElementChild?.removeAttribute("aria-current");
    }
  };
}
