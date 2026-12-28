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
  assert.equal(t.scroller.key(1), true);
  t.frames(2);
  assert.equal(t.p.stop, 1);
  assert.equal(t.scroller.key(-1), true);
  t.frames(2);
  assert.equal(t.scroller.key(-1), false);
});
