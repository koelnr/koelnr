// The movement on the home page. It works on the server-rendered markup, outside React state,
// and puts everything back when the page is left.
import type { Obj } from "@/lib/objects";
import { clamp, lerp, Scroller } from "@/lib/stepper";

const HOLD = 0.4;
const MOVE = 0.8;
const TILT = 0.5;
const ease = (t: number) => (1 - Math.cos(Math.PI * t)) / 2;

type Key = { u: number; cx: number; cy: number; s: number; rest?: boolean; i?: number };

// Coming back with Back or Forward restores what was on screen. Kept in memory only: the site stores nothing in the
// browser. A reload is left to the browser, which home.module.css helps by holding the sections' heights until then.
// One place for each history entry, so that two visits to this page do not share one.
const places = new Map<string, { i: number; stop: number; off: number; open: number }>();
// Browsers without the Navigation API share one place for each address.
const entry = () =>
  (window as Window & { navigation?: { currentEntry?: { key: string } } }).navigation?.currentEntry?.key ?? location.href;
let popped = false;
if (typeof window !== "undefined") addEventListener("popstate", () => (popped = location.pathname === "/"));

export function startHome(root: HTMLElement) {
  const q = <T extends HTMLElement = HTMLElement>(sel: string, el: Element = root) => el.querySelector<T>(sel)!;
  const qa = <T extends HTMLElement = HTMLElement>(sel: string) => [...root.querySelectorAll<T>(sel)];

  const services = q("[data-services]");
  const stage = q("[data-stage]");
  const area = q("[data-area]");
  const board = q("[data-board]");
  const head = q("[data-head]");
  const tell = q("[data-tell]");
  const panels = qa("[data-panel]");
  const cells = qa("[data-cell]");
  const links = cells.map((c) => q("a", c));
  const work = q("[data-work]");
  const rail = q("[data-rail]");
  const track = q("[data-track]");
  const shots = qa("[data-shot]");
  const count = q("[data-count]");
  const prev = q<HTMLButtonElement>("[data-prev]");
  const next = q<HTMLButtonElement>("[data-next]");

  const saved = popped ? places.get(entry()) : undefined;
  popped = false;
  const off = new AbortController();
  const { signal } = off;
  const motionOff = matchMedia("(prefers-reduced-motion: reduce)");
  const narrow = matchMedia("(max-width: 639.98px)");

  const scroller = new Scroller(window);
  const boardStops = scroller.add(services, stage, signal);
  const pageStops = scroller.add(work, q("[data-hold]"), signal);

  let still = false;
  let phone = false;
  let keys: Key[] = [];
  let G = { W: 0, H: 0, px: 0, top: 0, bw: 0, bh: 0, th: 0 };
  let xs: number[] = [];
  let sig = "";
  let hover = -1;
  let opened = -1;
  let told = -1;
  let cur = -1;
  let flat = false;
  let slide = false;
  /** The board is zoomed through: travelling, and it fits the window. */
  let zoom = false;
  // Where a relayout just put a section that scrolls normally, kept until the visitor moves.
  let kept: { el: Element; stop: number; y: number; x: number } | null = null;
  const stays = (el: Element) =>
    kept?.el === el && Math.abs(scrollY - kept.y) < 2 && Math.abs(rail.scrollLeft - kept.x) < 2;
  let shape = "";
  let place: { el: Element; stop: number; off: number } | null = null;
  const whead = q("[data-whead]");
  const ptr = { x: 0.5, y: 0.4 };
  let objects: Obj[] = [];
  const cellObjects: (Obj | undefined)[] = [];
  let dispose3d = () => {};
  const timers: (() => void)[] = [];

  const flip = (i: number, on: boolean) => {
    const o = cellObjects[i];
    if (o && o.flip !== on) {
      o.flip = on;
      o.style();
    }
  };

  const expanded = () =>
    cells.forEach((c, i) => {
      c.toggleAttribute("data-on", i === opened);
      const b = q("button", c);
      if (zoom) b.removeAttribute("aria-expanded");
      else b.setAttribute("aria-expanded", String(i === opened));
    });

  function plain() {
    head.style.cssText = area.style.cssText = board.style.cssText = tell.style.cssText = "";
    services.style.height = work.style.height = track.style.transform = "";
    shots.forEach((s) => (s.style.transform = s.style.transformOrigin = ""));
    cells.forEach((c, i) => {
      c.style.zIndex = q("[data-summary] span", c).style.opacity = "";
      const o = cellObjects[i];
      if (o) o.zoom = 1;
    });
  }

  // What the visitor is looking at, noted every frame so that a relayout can put it back.
  function locate(): typeof place {
    const mid = innerHeight / 2;
    for (const el of root.children) {
      const r = el.getBoundingClientRect();
      if (r.top > mid || r.bottom <= mid) continue;
      let stop = -1;
      if (kept && stays(el)) stop = kept.stop;
      else if (el === services) {
        if (zoom) stop = boardStops.stop;
        else if (opened >= 0) stop = opened + 1;
        else if (r.top > -head.offsetHeight) stop = 0;
        else {
          const off = (c: Element) => {
            const b = c.getBoundingClientRect();
            return Math.abs(b.top + b.height / 2 - mid);
          };
          stop = cells.reduce((best, c, i) => (off(c) < off(cells[best]) ? i : best), 0) + 1;
        }
      } else if (el === work) stop = slide ? pageStops.stop : cur;
      // below the top edge the gap is kept in pixels, above it as a share of the section, whose height may change
      return { el, stop: r.top > 1 && !stays(el) ? -1 : stop, off: r.top > 0 ? r.top : r.top / r.height };
    }
    return null;
  }

  function restore({ el, stop, off }: NonNullable<typeof place>) {
    const at = (node: Element, block: ScrollLogicalPosition = "start") =>
      node.scrollIntoView({ block, behavior: "instant" });
    // cleared here and not in layout(), which runs more than once for one resize
    kept = null;
    if (el === services && stop >= 0) {
      if (zoom) return boardStops.jump(stop);
      if (stop < 1 || stop > cells.length) at(el);
      else {
        opened = stop - 1;
        expanded();
        if (still) cells.forEach((_, j) => flip(j, j === opened));
        at(cells[opened], "center");
      }
      kept = { el, stop, y: scrollY, x: rail.scrollLeft };
    } else if (el === work && stop >= 0) {
      if (slide) return pageStops.jump(stop);
      at(el);
      rail.scrollTo({ left: shots[stop].offsetLeft - shots[0].offsetLeft, behavior: "instant" });
      kept = { el, stop, y: scrollY, x: rail.scrollLeft };
    } else {
      const r = el.getBoundingClientRect();
      scrollTo({ top: r.top + scrollY - (off > 0 ? off : off * r.height), behavior: "instant" });
    }
  }

  function layout() {
    wake();
    still = motionOff.matches;
    phone = narrow.matches;
    const travel = !still && !phone && !flat && innerHeight >= 480;
    // read before data-js drops the placeholder heights
    const y = scrollY;
    const was = place;
    root.setAttribute("data-js", "");
    scroller.travel = travel;
    scroller.H = 0;
    plain();
    slide = zoom = travel;
    pageStops.off = boardStops.off = false;
    services.toggleAttribute("data-travel", travel);
    work.toggleAttribute("data-slide", travel);
    if (travel) {
      opened = -1;
      rail.scrollLeft = 0;
      const W = stage.clientWidth;
      const H = stage.clientHeight;
      const px = parseFloat(getComputedStyle(head).paddingLeft);
      const top = head.offsetHeight;
      area.style.cssText = `position:absolute;left:${px}px;top:${top}px;width:${W - px * 2}px;height:${H - top - 28}px`;
      G = { W, H, px, top, bw: W - px * 2, bh: H - top - 28, th: tell.offsetHeight };
      scroller.H = H;
      // A window too short for the board's text scrolls it normally.
      zoom = cells.every(
        (c) => q("[data-summary]", c).getBoundingClientRect().bottom <= c.getBoundingClientRect().bottom + 1,
      );
      if (!zoom) {
        boardStops.off = true;
        services.removeAttribute("data-travel");
        area.style.cssText = "";
      }
      // A window too short for the pinned projects gets the swipe row instead.
      if (whead.offsetHeight + track.offsetHeight > H) {
        slide = false;
        pageStops.off = true;
        work.removeAttribute("data-slide");
      }
    }
    if (zoom) {
      const { W, H } = G;
      const rest = { cx: G.bw / 2, cy: G.bh / 2, s: 1, rest: true };
      keys = [{ u: 0, ...rest }];
      const stops = [0];
      let u = 0;
      cells.forEach((c, i) => {
        const a = q("[data-art]", c);
        const s = Math.min(W / c.offsetWidth, (H - G.th) / a.offsetHeight);
        const k = { cx: c.offsetLeft + c.offsetWidth / 2, cy: c.offsetTop + a.offsetHeight / 2, s, i };
        u += MOVE;
        keys.push({ u, ...k });
        u += HOLD;
        keys.push({ u, ...k });
        stops.push(u);
      });
      keys.push({ u: (u += 0.9), ...rest });
      stops.push(u);
      boardStops.stops = stops;
      services.style.height = `${H + u * H * 0.5}px`;
    }
    if (slide) {
      const { W, H } = G;
      const wide = Math.max(0, track.scrollWidth - work.clientWidth);
      xs = shots.map((c, i) =>
        i === shots.length - 1 ? wide : i ? clamp(c.offsetLeft + c.offsetWidth / 2 - W / 2, 0, wide) : 0,
      );
      pageStops.stops = shots.map((_, i) => i);
      work.style.height = `${H + (shots.length - 1) * H * 0.8}px`;
    }
    expanded();
    objects.forEach((o) => (o.dirty = true));
    if (!still) cells.forEach((_, i) => flip(i, false));
    sig = "";
    scroller.steppers.forEach((p) => p.reset());
    // Only a change of mode or size moves things; a phone's address bar changing the height does not.
    const now = [travel, zoom, slide, phone, still, flat, innerWidth, travel ? innerHeight : 0].join();
    // On the first layout there is only a place to restore after Back or Forward.
    if (was && now !== shape) restore(was);
    else if (scrollY !== y) scrollTo({ top: y, behavior: "instant" });
    shape = now;
  }

  function goTo(n: number) {
    n = clamp(n, 0, shots.length - 1);
    if (slide) pageStops.visit(n);
    else rail.scrollTo({ left: shots[n].offsetLeft - shots[0].offsetLeft, behavior: still ? "auto" : "smooth" });
  }

  function choose(i: number) {
    if (zoom) return boardStops.visit(i + 1);
    opened = opened === i ? -1 : i;
    expanded();
    if (still) cells.forEach((_, j) => flip(j, j === opened));
  }

  prev.addEventListener("click", () => goTo(cur - 1), { signal });
  next.addEventListener("click", () => goTo(cur + 1), { signal });
  cells.forEach((c, i) => {
    c.addEventListener("click", (e) => !(e.target as Element).closest("a") && choose(i), { signal });
    c.addEventListener(
      "pointerenter",
      (e) => {
        if (e.pointerType !== "mouse") return;
        hover = i;
        if (still) flip(i, true);
      },
      { signal },
    );
    c.addEventListener(
      "pointerleave",
      () => {
        if (hover === i) hover = -1;
        if (still && opened !== i) flip(i, false);
      },
      { signal },
    );
    const b = q("button", c);
    b.addEventListener(
      "focus",
      () => {
        if (!b.matches(":focus-visible")) return;
        hover = i;
        if (!zoom) return;
        const s = boardStops.stop;
        // Zoomed in: glide to the focused cell. Coming from outside the section: show the whole board.
        if (boardStops.pinned() && s > 0 && s <= cells.length) boardStops.visit(i + 1);
        else if (!boardStops.pinned()) boardStops.visit(services.getBoundingClientRect().top > 0 ? 0 : cells.length + 1);
      },
      { signal },
    );
    b.addEventListener("blur", () => hover === i && (hover = -1), { signal });
    // Zoomed through, the cell's own link is only there for keyboards: show its focus on the strip's copy.
    const link = q("a", c);
    const twin = q("a", panels[i]);
    link.addEventListener(
      "focus",
      () => {
        if (!zoom || !link.matches(":focus-visible")) return;
        twin.setAttribute("data-focus", "");
        boardStops.visit(i + 1);
      },
      { signal },
    );
    link.addEventListener("blur", () => twin.removeAttribute("data-focus"), { signal });
  });
  shots.forEach((s, i) =>
    s.addEventListener(
      "focusin",
      (e) => {
        if (slide && (e.target as Element).matches(":focus-visible") && pageStops.stop !== i) pageStops.visit(i);
      },
      { signal },
    ),
  );

  root.addEventListener("wheel", (e) => scroller.wheel(e, performance.now()), { passive: false, signal });
  addEventListener(
    "keydown",
    (e) => {
      const t = e.target as Element;
      if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return;
      // Tab scrolls to what it focuses; that scroll is not the visitor dragging the scrollbar.
      if (e.key === "Tab") scroller.keyAt = performance.now();
      if (t.closest?.("input,textarea,select,[contenteditable]") || (e.key === " " && t.closest?.("button,a"))) return;
      const dir =
        ["ArrowDown", "PageDown"].includes(e.key) || (e.key === " " && !e.shiftKey)
          ? 1
          : ["ArrowUp", "PageUp"].includes(e.key) || e.key === " "
            ? -1
            : 0;
      if (dir && scroller.key(dir, performance.now())) e.preventDefault();
    },
    { signal },
  );
  // A press (skip link, scrollbar) ends any leftover wheel momentum's claim on the page.
  addEventListener("pointerdown", () => scroller.interrupt(), { capture: true, passive: true, signal });
  addEventListener("touchend", () => (scroller.touchAt = performance.now()), { passive: true, signal });
  addEventListener("pointerup", () => scroller.release(), { passive: true, signal });
  addEventListener(
    "pointermove",
    (e) => {
      if (!e.buttons) scroller.release();
      ptr.x = e.clientX / innerWidth;
      ptr.y = e.clientY / innerHeight;
    },
    { passive: true, signal },
  );

  function travelFrame() {
    let zoomed = -1;
    let mix = 0;
    let apart = 0;
    const r = services.getBoundingClientRect();
    const u = boardStops.U;
    const now = u.toFixed(4) + r.height;
    let j = 0;
    while (j < keys.length - 2 && keys[j + 1].u < u) j++;
    const a = keys[j];
    const b = keys[j + 1];
    const t = clamp((u - a.u) / (b.u - a.u));
    const f = ease(t);
    const near = f < 0.5 ? a : b;
    if (!near.rest) zoomed = near.i!;
    if (!a.rest && !b.rest) mix = a.i === b.i ? 1 : Math.abs(1 - f * 2);
    else mix = a.rest && b.rest ? 0 : a.rest ? f : 1 - f;
    apart = a.i === b.i && a.i !== undefined ? t : a.i !== undefined && f < 0.5 ? 1 - f * 2 : 0;
    if (now + !boardStops.glide !== sig) {
      sig = now + !boardStops.glide;
      const dip = 1 - 0.2 * Math.sin(Math.PI * f);
      const s =
        a.s === b.s ? a.s * (a.i === b.i ? 1 : dip) : Math.exp(lerp(Math.log(a.s), Math.log(b.s), f));
      const scale = a.i !== b.i && !a.rest && !b.rest ? lerp(a.s, b.s, f) * dip : s;
      const z = a.rest && b.rest ? 0 : a.rest ? f : b.rest ? 1 - f : 1;
      const cx = lerp(a.cx, b.cx, f);
      const cy = lerp(a.cy, b.cy, f);
      const ox = lerp(G.bw / 2, G.W / 2 - G.px, z);
      const oy = lerp(G.bh / 2, (G.H - G.th) / 2 - G.top, z);
      board.style.transform = z ? `translate(${ox - cx * scale}px,${oy - cy * scale}px) scale(${scale})` : "";
      board.style.setProperty("--h", `${1 / scale}px`);
      head.style.opacity = String(1 - clamp(z * 3));
      head.style.visibility = z > 0.33 ? "hidden" : "";
      cells.forEach((c, i) => {
        const o = cellObjects[i];
        // Redrawing all six on every frame of a glide drops frames: only when the sharpness step changes, or at rest.
        const step = (v: number) => (v > 1.9 ? 3 : v > 1.15 ? 2 : 1);
        if (o && o.zoom !== scale && (!boardStops.glide || step(o.zoom) !== step(scale))) {
          o.zoom = scale;
          o.dirty = true;
        }
        c.style.zIndex = i === zoomed && z > 0.2 ? "4" : "";
        q("[data-summary] span", c).style.opacity = z > 0.02 ? String(1 - clamp(z * 2.5)) : "";
      });
      const show = zoomed < 0 ? 0 : clamp((mix - 0.6) * 2.5);
      tell.style.opacity = String(show);
      tell.style.visibility = show ? "visible" : "hidden";
      if (zoomed >= 0 && told !== zoomed) {
        told = zoomed;
        panels.forEach((p, i) => p.toggleAttribute("data-on", i === zoomed));
      }
    }
    return { zoomed, mix, apart };
  }

  function slideFrame() {
    const w = work.getBoundingClientRect();
    if (slide && w.top < innerHeight && w.bottom > 0) {
      const v = pageStops.U;
      const i0 = Math.min(shots.length - 1, Math.floor(v));
      const i1 = Math.min(shots.length - 1, i0 + 1);
      track.style.transform = `translateX(${-lerp(xs[i0], xs[i1], v - i0)}px)`;
      shots.forEach((s, i) => {
        const d = clamp(i - v, -1, 1);
        s.style.transformOrigin = d > 0 ? "0 50%" : "100% 50%";
        s.style.transform = d ? `rotateY(${(-d * 30 * TILT).toFixed(2)}deg)` : "";
      });
    }
  }

  function counter() {
    let n = 0;
    if (slide) n = Math.round(pageStops.U);
    else if (kept && kept.el === work && Math.abs(rail.scrollLeft - kept.x) < 2) n = kept.stop;
    else {
      const x = rail.scrollLeft;
      let best = 1e9;
      shots.forEach((s, i) => {
        const d = Math.abs(s.offsetLeft - shots[0].offsetLeft - x);
        if (d < best) {
          best = d;
          n = i;
        }
      });
      if (x + rail.clientWidth >= rail.scrollWidth - 4) n = shots.length - 1;
    }
    if (n === cur) return;
    cur = n;
    count.textContent = `${n + 1} / ${shots.length}`;
    prev.disabled = !n;
    next.disabled = n === shots.length - 1;
  }

  // Browsers stop animation frames in a hidden tab, so nothing runs or draws while it is away.
  // Nothing below reads the layout unless something has happened lately; 2.5s outlasts every glide and ease.
  let awake = 0;
  const wake = () => (awake = performance.now() + 2500);
  for (const type of ["scroll", "wheel", "pointermove", "pointerdown", "pointerup", "keydown", "focusin", "focusout", "resize", "touchstart", "touchend", "click"])
    addEventListener(type, wake, { capture: true, passive: true, signal });
  let last = 0;
  let raf = 0;
  function frame(t: number) {
    raf = requestAnimationFrame(frame);
    const dt = Math.min(0.05, (t - last) / 1000 || 0.016);
    last = t;
    if (t > awake && !scroller.steppers.some((p) => p.glide)) {
      // only an object that has just come into view, or got its WebGL context back
      objects.forEach((o) => o.vis && o.dirty && o.step(0, still));
      return;
    }
    const k = 1 - Math.exp(-dt * 7);
    let state = { zoomed: -1, mix: 0, apart: 0 };
    if (scroller.travel) {
      scroller.run(dt, performance.now());
      if (zoom) state = travelFrame();
      // Scrolled on while a cell's link has the keyboard: the focus, and so Enter, goes to the service now shown.
      const at = zoom && !boardStops.glide && boardStops.stop > 0 ? links.indexOf(document.activeElement as HTMLElement) : -1;
      if (at >= 0 && at !== boardStops.stop - 1) {
        if (links[boardStops.stop - 1]) links[boardStops.stop - 1].focus({ preventScroll: true });
        else links[at].blur();
      }
      slideFrame();
    }
    counter();

    let nearest: Obj | null = null;
    let nd = 1e9;
    if (phone && !still)
      objects.forEach((o) => {
        if (!o.vis) return;
        const b = o.cv.getBoundingClientRect();
        const d = Math.abs(b.top + b.height / 2 - innerHeight / 2);
        if (d < nd) {
          nd = d;
          nearest = o;
        }
      });
    objects.forEach((o) => {
      const i = cellObjects.indexOf(o);
      if (still) {
        o.te = i >= 0 && i === opened ? 0.7 : 0.3;
        o.trx = o.try = 0;
      } else if (phone) {
        o.te = i >= 0 && i === opened ? 1 : o === nearest ? clamp(1 - nd / (innerHeight * 0.34)) * 0.9 : 0;
        o.trx = 0;
        o.try = o === nearest ? (o.cv.getBoundingClientRect().top / innerHeight - 0.3) * 0.5 : 0;
      } else {
        o.trx = (ptr.y - 0.5) * 0.34 * TILT;
        o.try = (ptr.x - 0.5) * 0.7 * TILT;
        if (i >= 0)
          o.te =
            state.zoomed === i && state.mix > 0.5
              ? state.apart
              : i === opened
                ? 1
                : hover === i && state.mix < 0.3
                  ? 0.8
                  : 0;
        else {
          const b = o.cv.getBoundingClientRect();
          o.te = o.cv.closest("[data-say]")
            ? clamp((-b.top / b.height) * 2.2 - 0.1)
            : clamp(1 - (Math.abs(b.left + b.width / 2 - innerWidth / 2) / innerWidth) * 2.4) * 0.7;
        }
      }
      o.step(k, still);
    });
    // The router removes the page before this is torn down, and moves to the new entry as it does: so the place is
    // noted here, while the page is still in the document.
    if (!root.isConnected) return;
    place = locate();
    if (place)
      places.set(entry(), { i: [...root.children].indexOf(place.el), stop: place.stop, off: place.off, open: opened });
    // between sections or in the footer there is no place, and an older one would put Back higher up
    else places.delete(entry());
  }

  motionOff.addEventListener("change", layout, { signal });
  narrow.addEventListener("change", layout, { signal });
  addEventListener("resize", layout, { signal });
  // Not the whole page: the layout changes its height, which would call it again.
  const ro = new ResizeObserver(layout);
  ro.observe(q("[data-open]"));
  document.fonts?.ready.then(() => !signal.aborted && layout());
  const back = saved && root.children[saved.i] ? { ...saved, el: root.children[saved.i] } : null;
  // On a phone, cards are left as the visitor had them and the scroll position is what comes back.
  if (back && narrow.matches) {
    opened = back.open;
    if (back.el === services) back.stop = -1;
  }
  place = back;
  layout();
  // With a hash in the URL the browser scrolls to it after this, so put the place back once more before drawing.
  const again = back ? requestAnimationFrame(() => restore(back)) : 0;
  timers.push(() => cancelAnimationFrame(again));
  raf = requestAnimationFrame(frame);

  const seen = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.setAttribute("data-drawn", "");
        seen.unobserve(e.target);
      }),
    { threshold: 0.25 },
  );
  qa("[data-draw]").forEach((el) => seen.observe(el));

  // three.js arrives after the page has loaded and painted, in its own chunk, and builds one object at a time.
  const noWebgl = (err: unknown) => {
    if (signal.aborted) return;
    console.warn("3D is unavailable", err);
    flat = true;
    root.setAttribute("data-flat", "");
    layout();
  };
  const load3d = () =>
    import("@/lib/objects")
      .then(({ createObjects }) => {
        if (signal.aborted) return;
        const css = getComputedStyle(document.documentElement);
        const v = (name: string) => css.getPropertyValue(`--color-${name}`).trim();
        const made = createObjects(
          qa<HTMLCanvasElement>("canvas[data-obj]"),
          { paper: v("paper"), pale: v("pale"), dark: v("dark"), red: v("red"), edge: v("ink") },
          (o) => {
            const i = cells.findIndex((c) => c.contains(o.cv));
            if (i >= 0) cellObjects[i] = o;
            if (!motionOff.matches) o.e = 1;
            sig = "";
            wake();
          },
          noWebgl,
        );
        objects = made.all;
        dispose3d = made.dispose;
      })
      .catch(noWebgl);
  const afterPaint = () => {
    const id = setTimeout(load3d, 200);
    timers.push(() => clearTimeout(id));
  };
  if (document.readyState === "complete") afterPaint();
  else addEventListener("load", afterPaint, { once: true, signal });

  return () => {
    // popstate also fires for links within this page, which must not count as coming back later
    popped = false;
    off.abort();
    ro.disconnect();
    cancelAnimationFrame(raf);
    seen.disconnect();
    timers.forEach((stop) => stop());
    dispose3d();
    opened = -1;
    scroller.travel = false;
    qa("[data-draw]").forEach((el) => el.removeAttribute("data-drawn"));
    plain();
    expanded();
    services.removeAttribute("data-travel");
    work.removeAttribute("data-slide");
    root.removeAttribute("data-js");
    root.removeAttribute("data-flat");
  };
}
