import { useEffect, useRef, type RefObject } from 'react';

type Point = { x: number; y: number };
const origin = (): Point => ({ x: 0, y: 0 });

// A critically damped spring keeps its velocity when the cursor reverses.
// The eyes lead, followed by the head, then a smaller shoulder movement.
function joint(rate: number) {
  const position = origin();
  const velocity = origin();
  return (target: Point, seconds: number) => {
    const decay = Math.exp(-rate * seconds);
    let moving = false;
    for (const axis of ['x', 'y'] as const) {
      const delta = position[axis] - target[axis];
      const slope = velocity[axis] + rate * delta;
      position[axis] = target[axis] + (delta + slope * seconds) * decay;
      velocity[axis] = (velocity[axis] - rate * slope * seconds) * decay;
      if (Math.abs(delta) > 0.001 || Math.abs(velocity[axis]) > 0.01)
        moving = true;
      else {
        position[axis] = target[axis];
        velocity[axis] = 0;
      }
    }
    return { ...position, moving };
  };
}

export function useGaze(root: RefObject<HTMLElement>, enabled: boolean) {
  const move = useRef<(x: number, y: number) => void>(() => {});
  useEffect(() => {
    if (!enabled) return;
    const portrait =
      root.current?.querySelector<HTMLElement>('[data-portrait]');
    if (!portrait) return;
    const eyes = joint(34);
    const head = joint(17);
    const shoulders = joint(10);
    let target = origin();
    let frame = 0;
    let previous = 0;
    function tick(now: number) {
      const dt = Math.min(0.05, Math.max(0, now - previous) / 1000);
      previous = now;
      const gaze = eyes(target, dt);
      const pose = head(target, dt);
      const body = shoulders(target, dt);
      const style = portrait!.style;
      style.setProperty('--eye-x', String(gaze.x));
      style.setProperty('--eye-y', String(gaze.y));
      style.setProperty('--x', String(pose.x));
      style.setProperty('--y', String(pose.y));
      style.setProperty('--lean', String(body.x));
      frame =
        gaze.moving || pose.moving || body.moving
          ? requestAnimationFrame(tick)
          : 0;
    }
    move.current = (x, y) => {
      target = { x, y };
      if (!frame) {
        previous = performance.now();
        frame = requestAnimationFrame(tick);
      }
    };
    const reset = () => move.current(0, 0);
    window.addEventListener('blur', reset);
    return () => {
      window.removeEventListener('blur', reset);
      cancelAnimationFrame(frame);
      move.current = () => {};
      for (const prop of ['--eye-x', '--eye-y', '--x', '--y', '--lean'])
        portrait.style.removeProperty(prop);
    };
  }, [root, enabled]);
  return move;
}
