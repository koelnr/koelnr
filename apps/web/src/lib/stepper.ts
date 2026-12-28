// One scroll, one stop: used by the services board and by the projects.
// The picture follows U, a value animated here, and never the raw scroll position. Browsers do not let a page cancel a
// scroll that began above a section, so leftover momentum moves the (invisible) scroll position and is quietly put back.

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));

type Box = { getBoundingClientRect(): { top: number; bottom: number }; offsetHeight: number };
type Win = {
  scrollY: number;
  scrollTo(o: ScrollToOptions): void;
  scrollBy(o: ScrollToOptions): void;
};
type Wheel = { deltaY: number; deltaX: number; deltaMode: number; ctrlKey: boolean; cancelable: boolean; preventDefault(): void };
type Glide = { from: number; to: number; t: number; d: number };

/** What the two pinned sections share: the last wheel, touch and scroll movement. */
export class Scroller {
  /** Set by the page layout: whether scroll is taken over at all, and the viewport height. */
  travel = false;
  H = 0;
  wheelAt = -1e9;
  wheelSize = 0;
  touchAt = -1e9;
  movedAt = 0;
  seenY = 0;
  readonly steppers: Stepper[] = [];
  readonly win: Win;
  constructor(win: Win) {
    this.win = win;
  }

  add(sec: Box, pane?: HTMLElement, signal?: AbortSignal) {
    const s = new Stepper(this, sec, pane, signal);
    this.steppers.push(s);
    return s;
  }

  wheel(e: Wheel, now: number) {
    if (!this.travel || e.ctrlKey || !e.deltaY || Math.abs(e.deltaY) < Math.abs(e.deltaX)) return;
    // trackpads keep sending shrinking events after the fingers lift; a pause or a clear jump in size is a new scroll
    const size = Math.abs(e.deltaY) * (e.deltaMode === 1 ? 32 : 1);
    const fresh = now - this.wheelAt > 160 || size > this.wheelSize * 1.7 + 12;
    this.wheelAt = now;
    this.wheelSize = fresh ? size : Math.max(size, this.wheelSize * 0.92);
    this.steppers.forEach((p) => p.wheel(e, fresh));
  }

  /** Arrow, Page and Space keys. dir is 1 or -1; returns true when the key was used here. */
  key(dir: number) {
    const p = this.steppers.find((s) => s.pinned() && s.stop >= 0);
    if (!p) return false;
    if (p.busy() || p.step(dir)) return true;
    p.letGo = true;
    return false;
  }

  run(dt: number, now: number) {
    const y = this.win.scrollY;
    const jump = Math.abs(y - this.seenY);
    const moved = jump > 0.5;
    if (moved) this.movedAt = now;
    this.steppers.forEach((p) => p.run(dt, now, y, jump, moved));
    this.seenY = this.win.scrollY;
  }
}

export class Stepper {
  stops = [0];
  /** The animated position, in the same units as stops. */
  U = 0;
  glide: Glide | null = null;
  stop = -1;
  want = -1;
  letGo = false;

  private s: Scroller;
  private sec: Box;

  constructor(s: Scroller, sec: Box, pane?: HTMLElement, signal?: AbortSignal) {
    this.s = s;
    this.sec = sec;
    let y0: number | null = null;
    pane?.addEventListener(
      "touchstart",
      (e) => {
        y0 = this.pinned() && this.stop >= 0 && e.touches.length === 1 ? e.touches[0].clientY : null;
      },
      { passive: true, signal },
    );
    pane?.addEventListener(
      "touchmove",
      (e) => {
        if (y0 !== null && e.cancelable) e.preventDefault();
      },
      { passive: false, signal },
    );
    pane?.addEventListener(
      "touchend",
      (e) => {
        if (y0 === null) return;
        const d = y0 - e.changedTouches[0].clientY;
        y0 = null;
        if (Math.abs(d) > 30 && !this.busy() && !this.step(Math.sign(d))) {
          this.letGo = true;
          s.win.scrollBy({ top: Math.sign(d) * s.H * 0.9, behavior: "smooth" });
        }
      },
      { signal },
    );
  }

  get last() {
    return this.stops.length - 1;
  }
  y(i: number) {
    return (
      this.sec.getBoundingClientRect().top +
      this.s.win.scrollY +
      (this.stops[i] / this.stops[this.last]) * (this.sec.offsetHeight - this.s.H)
    );
  }
  pinned() {
    const b = this.sec.getBoundingClientRect();
    return this.s.travel && b.top <= 1 && b.bottom >= this.s.H - 1;
  }
  nearest() {
    let n = 0;
    const y = this.s.win.scrollY;
    this.stops.forEach((_, i) => {
      if (Math.abs(this.y(i) - y) < Math.abs(this.y(n) - y)) n = i;
    });
    return n;
  }
  busy() {
    return !!this.glide && this.glide.t / this.glide.d < 0.6;
  }
  go(i: number, secs = 1.15) {
    this.stop = i;
    this.letGo = false;
    if (Math.abs(this.U - this.stops[i]) > 0.001) this.glide = { from: this.U, to: this.stops[i], t: 0, d: secs };
  }
  /** From a click, which can come before the section is in place. */
  visit(i: number) {
    if (!this.pinned()) {
      this.want = i;
      this.s.win.scrollTo({ top: this.y(i), behavior: "smooth" });
    }
    this.go(i);
  }
  /** False at either end: the page scrolls on as normal. */
  step(dir: number) {
    const n = this.stop + dir;
    if (n < 0 || n > this.last) return false;
    this.go(n);
    return true;
  }
  reset() {
    this.glide = null;
    if (this.s.travel && this.stop >= 0) {
      this.stop = Math.min(this.stop, this.last);
      this.U = this.stops[this.stop];
    }
  }
  wheel(e: Wheel, fresh: boolean) {
    if (!this.pinned() || this.stop < 0 || (this.letGo && !fresh)) return;
    if (!fresh || this.busy() || this.step(Math.sign(e.deltaY))) {
      if (e.cancelable) e.preventDefault();
    } else this.letGo = true;
  }
  run(dt: number, now: number, y: number, jump: number, moved: boolean) {
    const s = this.s;
    if (this.pinned()) {
      this.want = -1;
      if (this.stop < 0) {
        const end = s.seenY > y ? this.last : 0;
        if (jump > s.H * 0.9) this.go(this.nearest());
        else {
          this.stop = end;
          this.U = this.stops[end];
          this.glide = null;
        }
      }
      if (Math.abs(this.y(this.stop) - y) > 1 && !this.letGo) {
        if (now - s.wheelAt < 400 || now - s.touchAt < 1500 || now - s.movedAt > 220)
          s.win.scrollTo({ top: this.y(this.stop), behavior: "instant" });
        else if (moved) {
          const n = this.nearest();
          if (n !== this.stop) this.go(n); // scrollbar or a link
        }
      }
    } else if (this.want < 0) {
      this.stop = -1;
      this.letGo = false;
      this.glide = null;
      this.U = this.sec.getBoundingClientRect().top > 0 ? 0 : this.stops[this.last];
    }
    const g = this.glide;
    if (g) {
      g.t = Math.min(g.d, g.t + dt);
      const q = g.t / g.d;
      this.U = lerp(g.from, g.to, q < 0.5 ? 2 * q * q : 1 - (-2 * q + 2) ** 2 / 2);
      if (q === 1) this.glide = null;
    }
  }
}
