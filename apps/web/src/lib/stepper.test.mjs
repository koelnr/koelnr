// node --test src/lib/stepper.test.mjs
import assert from "node:assert/strict";
import test from "node:test";
import { Scroller } from "./stepper.ts";

const H = 900;
const TOP = 1000; // where the section starts on the page

function setup() {
  const win = {
    scrollY: 0,
    scrollTo: ({ top }) => (win.scrollY = top),
    scrollBy: () => {},
  };
  const scroller = new Scroller(win);
  scroller.travel = true;
  scroller.H = H;
  const p = scroller.add({
    offsetHeight: H * 3,
    getBoundingClientRect: () => ({ top: TOP - win.scrollY, bottom: TOP - win.scrollY + H * 3 }),
  });
  p.stops = [0, 1, 2];
  let now = 1000;
  const frames = (seconds) => {
    for (let i = 0; i < seconds * 60; i++) scroller.run(1 / 60, (now += 1000 / 60));
  };
  const wheel = (deltaY) => {
    const e = { deltaY, deltaX: 0, deltaMode: 0, ctrlKey: false, cancelable: true, cancelled: false };
    e.preventDefault = () => (e.cancelled = true);
    scroller.wheel(e, now);
    if (!e.cancelled) win.scrollY += deltaY;
    return e.cancelled;
  };
  // a trackpad fling: many shrinking events, one per frame
  const fling = (dir) => {
    for (let d = 120; d >= 1; d *= 0.93) {
      wheel(dir * d);
      frames(1 / 60);
    }
    frames(2);
  };
  const arrive = (y) => {
    win.scrollY = y - 40;
    frames(0.1);
    win.scrollY = y;
    frames(0.5);
  };
  return { win, scroller, p, frames, wheel, fling, arrive };
}

test("one notch or one fling moves exactly one stop, and momentum adds nothing", () => {
  const t = setup();
  t.arrive(TOP);
  assert.equal(t.p.stop, 0);
  assert.equal(t.wheel(100), true);
  t.frames(2);
  assert.deepEqual([t.p.stop, t.p.U, t.win.scrollY], [1, 1, t.p.y(1)]);
  t.fling(1);
  assert.deepEqual([t.p.stop, t.p.U], [2, 2]);
  t.fling(-1);
  assert.deepEqual([t.p.stop, t.p.U], [1, 1]);
});

test("both ends let go", () => {
  const t = setup();
  t.arrive(TOP);
  t.frames(1);
  assert.equal(t.wheel(-100), false);
  t.frames(1);
  assert.equal(t.p.stop, -1);

  t.arrive(TOP);
  for (let i = 0; i < 2; i++) {
    t.wheel(100);
    t.frames(2);
  }
  assert.equal(t.p.stop, 2);
  assert.equal(t.wheel(100), false);
  t.frames(1);
  assert.equal(t.p.stop, -1);
});

test("coming from below lands on the last stop without rewinding", () => {
  const t = setup();
  t.win.scrollY = TOP + H * 2 + 40;
  t.frames(0.1);
  t.win.scrollY = TOP + H * 2 - 10;
  t.scroller.run(1 / 60, 5000);
  assert.deepEqual([t.p.stop, t.p.U, t.p.glide], [2, 2, null]);
});

test("keys step, and hand the page back at the end", () => {
  const t = setup();
  t.arrive(TOP);
  assert.equal(t.scroller.key(1, 1e5), true);
  t.frames(2);
  assert.equal(t.p.stop, 1);
  assert.equal(t.scroller.key(-1, 2e5), true);
  t.frames(2);
  assert.equal(t.scroller.key(-1, 3e5), false);
});

// One wheel gesture, with Chrome's rule: once its first event is not cancelled, the rest cannot be.
function gesture(t, deltas, ms = 16) {
  let locked = false;
  deltas.forEach((deltaY, i) => {
    const e = { deltaY, deltaX: 0, deltaMode: 0, ctrlKey: false, cancelable: !locked, cancelled: false };
    e.preventDefault = () => (e.cancelled = e.cancelable);
    t.scroller.wheel(e, (t.now += ms));
    if (i === 0 && !e.cancelled) locked = true;
    if (!e.cancelled) t.win.scrollY += deltaY;
    t.scroller.run(ms / 1000, t.now);
  });
  for (let i = 0; i < 120; i++) t.scroller.run(1 / 60, (t.now += 16));
}
const swipe = (peak) => {
  const d = [4, 12, peak * 0.4, peak];
  for (let v = peak * 0.9; v >= 2; v *= 0.9) d.push(v);
  return d;
};
function five() {
  const t = setup();
  t.p.stops = [0, 1, 2, 3, 4]; // half a screen apart
  t.now = 100000;
  t.settle = (y) => {
    t.win.scrollY = y;
    for (let i = 0; i < 60; i++) t.scroller.run(1 / 60, (t.now += 16));
  };
  return t;
}

test("a relayout that moves the page puts the visitor back on the same stop", () => {
  const t = five();
  t.settle(TOP - 40);
  t.settle(TOP);
  t.p.jump(3);
  t.win.scrollY = TOP + H * 2; // the browser clamped the scroll while the heights were collapsed
  t.p.jump(3);
  t.settle(t.win.scrollY);
  assert.deepEqual([t.p.stop, t.p.U, t.win.scrollY], [3, 3, t.p.y(3)]);
});

for (const [name, from, dir, want] of [
  ["above", TOP - 400, 1, 0],
  ["below", TOP + H * 2 + 400, -1, 4],
]) {
  test(`a page key that scrolls in from ${name} lands on the end stop`, () => {
    const t = five();
    t.settle(from);
    t.scroller.key(dir, t.now);
    for (let i = 0; i < 18; i++) {
      t.win.scrollY += dir * 50; // the browser's own smooth scroll
      t.scroller.run(1 / 60, (t.now += 16));
    }
    for (let i = 0; i < 90; i++) t.scroller.run(1 / 60, (t.now += 16));
    assert.deepEqual([t.p.stop, t.win.scrollY], [want, t.p.y(want)]);
  });
}

for (const [out, peak] of [[5, 80], [5, 300], [60, 300], [200, 700]]) {
  test(`a swipe starting ${out}px outside with peak ${peak} only carries you in`, () => {
    for (const [from, dir, want] of [
      [TOP - out, 1, 0],
      [TOP + H * 2 + out, -1, 4],
    ]) {
      const t = five();
      t.settle(from);
      gesture(t, swipe(peak).map((d) => d * dir));
      assert.deepEqual([t.p.stop, t.win.scrollY], [want, t.p.y(want)]);
      gesture(t, [dir * 100]); // a new gesture may step
      assert.equal(t.p.stop, want + dir);
    }
  });
}

// A wheel stream as it arrives: one event and one frame every 16ms, with no settling in between.
function stream(t, deltas, ms = 16) {
  for (const deltaY of deltas) {
    const e = { deltaY, deltaX: 0, deltaMode: 0, ctrlKey: false, cancelable: true, cancelled: false };
    e.preventDefault = () => (e.cancelled = true);
    t.scroller.wheel(e, (t.now += ms));
    if (!e.cancelled) t.win.scrollY += deltaY;
    t.scroller.run(ms / 1000, t.now);
  }
}
const coast = (peak, decay = 0.95) => {
  const d = [peak * 0.2, peak * 0.5, peak];
  for (let v = peak * decay; v >= 1; v *= decay) d.push(v);
  return d;
};
const inside = () => {
  const t = five();
  t.settle(TOP - 40);
  t.settle(TOP);
  return t;
};
const rest = (t) => t.settle(t.win.scrollY);

for (const decay of [0.9, 0.95, 0.97]) {
  for (const peak of [25, 40, 60, 120, 300]) {
    test(`a second swipe of peak ${peak} steps again while the first (decay ${decay}) coasts`, () => {
      const t = inside();
      stream(t, coast(peak, decay).slice(0, 50)); // 800ms, or less if it has died away
      if (coast(peak, decay).length < 50) t.now += (50 - coast(peak, decay).length) * 16;
      assert.equal(t.p.stop, 1);
      stream(t, coast(peak, decay));
      rest(t);
      assert.equal(t.p.stop, 2);
    });
  }
}

test("wheel notches half a second apart each move one stop", () => {
  const t = inside();
  for (const want of [1, 2, 3, 4]) {
    stream(t, [100]);
    for (let i = 0; i < 30; i++) t.scroller.run(0.016, (t.now += 16));
    assert.equal(t.p.stop, want);
  }
});

test("momentum with merged or uneven frames adds no step", () => {
  for (const peak of [40, 120, 700]) {
    const t = inside();
    stream(t, coast(peak).map((d, i) => (i % 7 === 6 ? d * 2 : i % 5 === 4 ? d * 0.6 : d)));
    rest(t);
    assert.equal(t.p.stop, 1, `peak ${peak}`);
  }
});

test("a swipe from 5 to 400px outside, peak 40 to 1200, only carries you in", () => {
  for (const out of [5, 60, 200, 400])
    for (const peak of [40, 80, 300, 700, 1200])
      for (const [from, dir, want] of [
        [TOP - out, 1, 0],
        [TOP + H * 2 + out, -1, 4],
      ]) {
        const t = five();
        t.settle(from);
        gesture(t, swipe(peak).map((d) => d * dir));
        const carried = dir > 0 ? t.win.scrollY >= TOP : t.win.scrollY <= TOP + H * 2;
        if (!carried) continue; // too weak to reach the section
        assert.deepEqual([t.p.stop, t.win.scrollY], [want, t.p.y(want)], `${out}px peak ${peak} dir ${dir}`);
        gesture(t, [dir * 100]);
        assert.equal(t.p.stop, want + dir, `next after ${out}px peak ${peak}`);
      }
});

test("a held scrollbar is not snapped back until it is let go", () => {
  const t = inside();
  t.now += 5000;
  t.win.scrollY = TOP + 700; // dragged: no wheel, key or touch
  t.settle(t.win.scrollY); // then held still for a second
  assert.equal(t.win.scrollY, TOP + 700);
  assert.equal(t.p.stop, 2);
  t.scroller.release();
  t.settle(t.win.scrollY);
  assert.equal(t.win.scrollY, t.p.y(2));
});

test("a scroll that never reports a release is settled after a while", () => {
  const t = inside();
  t.now += 5000;
  t.win.scrollY = TOP + 700; // find-in-page: no wheel, key, touch or pointer
  for (let i = 0; i < 3; i++) t.settle(t.win.scrollY);
  assert.equal(t.win.scrollY, t.p.y(2));
});

test("a stall that merges frames of a coasting swipe adds no step", () => {
  const extra = [];
  for (const frames of [3, 4, 6, 8])
    for (let at = 3; at < 53; at++) {
      const t = inside();
      const d = coast(100);
      stream(t, d.slice(0, at));
      t.now += (frames - 1) * 16; // the page was busy; the browser hands over one summed event
      stream(t, [d.slice(at, at + frames).reduce((a, b) => a + b, 0), ...d.slice(at + frames)]);
      rest(t);
      if (t.p.stop !== 1) extra.push(`${frames}@${at}`);
    }
  assert.deepEqual(extra, []);
});

test("a second swipe still steps when the events arrive a little late", () => {
  for (const ms of [20, 25, 33]) {
    const t = inside();
    stream(t, coast(25).slice(0, 50), ms);
    stream(t, coast(25), ms);
    rest(t);
    assert.equal(t.p.stop, 2, `every ${ms}ms`);
  }
});

// A slow machine: one event per frame, carrying the sum of what arrived in it. The second swipe cuts the first short.
function slow(ms, peak, gap = 800) {
  const at = (deltas, start) => deltas.map((d, i) => [start + (i + 1) * 16, d]);
  const all = [...at(coast(peak), 0).filter(([when]) => when <= gap), ...at(coast(peak), gap)];
  const out = [];
  for (let end = ms; all.length; end += ms) {
    let sum = 0;
    while (all.length && all[0][0] <= end) sum += all.shift()[1];
    if (sum) out.push(sum);
  }
  return out;
}

for (const ms of [45, 60, 80, 100]) {
  test(`a second swipe still steps when events arrive every ${ms}ms`, () => {
    for (const peak of [25, 60, 120, 300]) {
      const t = inside();
      stream(t, slow(ms, peak), ms);
      rest(t);
      assert.equal(t.p.stop, 2, `peak ${peak}`);
    }
  });
}
