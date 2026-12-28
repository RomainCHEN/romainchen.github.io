/**
 * Spring-damped easing for the pen strokes.
 *
 * Every pen mark on the page is drawn by one short spring: it starts from
 * rest, overshoots by a hair, and settles, the way a hand moving a nib does.
 * The solver is a semi-implicit Euler step of a damped harmonic oscillator,
 * substepped so a dropped frame never makes it explode. A run stops itself
 * once it has settled, so no loop is left behind.
 */

export interface SpringOptions {
  /** Where the value starts. */
  from?: number;
  /** Where it settles. */
  to: number;
  /** Initial velocity, in units per second. */
  velocity?: number;
  /** Spring constant: higher is quicker. */
  stiffness?: number;
  /** Damping constant: lower passes zero before settling. */
  damping?: number;
  mass?: number;
  /** Called every frame with the current value. */
  onUpdate: (value: number) => void;
  /** Called once when the spring has come to rest at `to`. */
  onDone?: () => void;
}

/** Run one spring to rest; the returned function cancels it. */
export function runSpring({
  from = 0,
  to,
  velocity = 0,
  stiffness = 190,
  damping = 22,
  mass = 1,
  onUpdate,
  onDone,
}: SpringOptions): () => void {
  let x = from;
  let v = velocity;
  let last = performance.now();
  let frame = 0;
  let stopped = false;

  const tick = (now: number) => {
    if (stopped) return;
    const elapsed = Math.min(0.032, Math.max(0.001, (now - last) / 1000));
    last = now;
    const steps = Math.max(1, Math.ceil(elapsed / 0.008));
    const h = elapsed / steps;
    for (let i = 0; i < steps; i += 1) {
      const a = (-stiffness * (x - to) - damping * v) / mass;
      v += a * h;
      x += v * h;
    }
    if (Math.abs(x - to) < 0.0008 && Math.abs(v) < 0.008) {
      onUpdate(to);
      onDone?.();
      return;
    }
    onUpdate(x);
    frame = requestAnimationFrame(tick);
  };

  frame = requestAnimationFrame(tick);
  return () => {
    stopped = true;
    if (frame) cancelAnimationFrame(frame);
  };
}
