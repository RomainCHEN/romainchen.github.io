import type { Evidence } from '@/content/types';

/** How far along each state is, of four ticks. */
const FILL: Record<Evidence, number> = {
  planned: 1,
  designed: 2,
  collecting: 3,
  instrumented: 3,
  piloted: 3,
  shipped: 4,
};

/**
 * The evidence state as four ticks, filled to how far along the component
 * goes. The label beside it names the state; the ticks are not the only
 * carrier, so the reading never rests on colour alone.
 */
export function Ticks({ state }: { state: Evidence }) {
  const fill = FILL[state];
  return (
    <span className="tcb-ticks" aria-hidden="true">
      {[1, 2, 3, 4].map((step) => (
        <span key={step} data-tick={step <= fill ? 'filled' : 'empty'} />
      ))}
    </span>
  );
}
