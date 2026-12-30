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
  wheelPeak = 0;
  wheelDir = 0;
  /** The gesture has died down, so a jump in size can be a new one. */
  wheelFallen = false;
  /** The weakest pair of events since it died down: what a new swipe on top of the old one rises from. */
  wheelLow = 0;
  wheelLast = 0;
  /** The last few gaps between events, to tell a stall from a machine that is slow all along. */
  gaps = [16, 16, 16, 16];
  freshAt = -1e9;
  keyAt = -1e9;
  /** The page moved with no wheel, key or touch: a scrollbar may still be held. */
  dragging = false;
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
    // Trackpads keep sending shrinking events after the fingers lift. A new scroll is a pause, a turn, or a clear rise
    // from the weakest point after the last one died down. A swipe that is still speeding up is the same scroll.
    // Doubling allows for two frames arriving merged into one event; after a stall of 3 frames or more, well above the recent gaps, the size is read per frame.
    const size = Math.abs(e.deltaY) * (e.deltaMode === 1 ? 32 : 1);
    this.dragging = false;
    const dir = Math.sign(e.deltaY);
    const gap = now - this.wheelAt;
    const stalled = gap > 40 && gap > 2 * Math.min(...this.gaps);
    const fresh =
      gap > 160 ||
      (dir !== this.wheelDir && size > 4) ||
      (this.wheelFallen &&
        now - this.freshAt > 300 &&
        size * (stalled ? 16 / gap : 1) > this.wheelLow * 2 + 6);
    // a pause says nothing about how fast this machine delivers
    this.gaps = gap > 160 ? this.gaps : [...this.gaps.slice(1), gap];
    this.wheelAt = now;
    this.wheelPeak = fresh ? size : Math.max(size, this.wheelPeak);
    const fallen = !fresh && (this.wheelFallen || (this.wheelPeak > 15 && size < this.wheelPeak * 0.5));
    // the stronger of each two events, so that one dropped frame does not set the floor
    const pair = Math.max(size, this.wheelLast);
    this.wheelLow = fallen && this.wheelFallen ? Math.min(this.wheelLow, pair) : pair;
    this.wheelLast = size;
    this.wheelFallen = fallen;
    if (fresh) {
      this.wheelDir = dir;
      this.freshAt = now;
    }
    this.steppers.forEach((p) => p.wheel(e, fresh));
  }

  /** Arrow, Page and Space keys. dir is 1 or -1; returns true when the key was used here. */
  key(dir: number, now: number) {
    // the browser may still be gliding from this key when a section is reached; that is not a scrollbar drag
    this.keyAt = now;
    this.interrupt();
    const p = this.steppers.find((s) => s.pinned() && s.stop >= 0);
    if (!p) return false;
    if (p.busy() || p.step(dir)) return true;
    p.letGo = true;
    return false;
  }

  /** A key or a press replaces whatever the last wheel or click was doing. */
  interrupt() {
    this.wheelAt = -1e9;
    this.release();
    this.steppers.forEach((p) => (p.want = -1));
  }

  /** The pointer is up again, so the page may be settled onto its stop. */
  release() {
    this.dragging = false;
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
  /** This section scrolls normally, whatever the rest of the page does. */
  off = false;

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
    return this.s.travel && !this.off && b.top <= 1 && b.bottom >= this.s.H - 1;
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
    // long enough to swallow a double report, short enough that a deliberate scroll 0.4s later counts
    return !!this.glide && this.glide.t < 0.35;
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
  /** Put the page and the picture on a stop at once, after the layout has moved. */
  jump(i: number) {
    this.stop = clamp(i, 0, this.last);
    this.U = this.stops[this.stop];
    this.glide = null;
    this.want = -1;
    this.letGo = false;
    this.s.win.scrollTo({ top: this.y(this.stop), behavior: "instant" });
    this.s.seenY = this.s.win.scrollY;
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
    this.want = -1;
    if (!this.pinned() || this.stop < 0 || (this.letGo && !fresh)) return;
    if (!fresh || this.busy() || this.step(Math.sign(e.deltaY))) {
      if (e.cancelable) e.preventDefault();
    } else this.letGo = true;
  }
  run(dt: number, now: number, y: number, jump: number, moved: boolean) {
    const s = this.s;
    const carried = now - s.wheelAt < 400;
    let held = this.pinned();
    // A wheel gesture can outrun the section between two frames. It only carries you in: hold the stop it reached.
    if (!held && s.travel && !this.off && carried && !this.letGo && this.want < 0) {
      if (this.stop >= 0) held = true;
      else {
        const first = this.y(0);
        const end = this.y(this.last);
        held = (s.seenY < first - 1 && y > first) || (s.seenY > end + 1 && y < end);
      }
    }
    if (this.want >= 0 && Math.abs(this.y(this.want) - y) < 2) this.want = -1; // a click's smooth scroll has arrived
    if (held) {
      const keyed = now - s.keyAt < 1000;
      if (this.stop < 0) {
        const end = s.seenY > y ? this.last : 0;
        if (!carried && !keyed && jump > s.H * 0.9) this.go(this.nearest());
        else {
          this.stop = end;
          this.U = this.stops[end];
          this.glide = null;
        }
      }
      if (this.want < 0 && Math.abs(this.y(this.stop) - y) > 1 && !this.letGo) {
        if (carried || keyed || now - s.touchAt < 1500 || (now - s.movedAt > 220 && (!s.dragging || now - s.movedAt > 2000)))
          s.win.scrollTo({ top: this.y(this.stop), behavior: "instant" });
        else if (moved) {
          s.dragging = true;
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
