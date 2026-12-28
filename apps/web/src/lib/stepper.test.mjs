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
