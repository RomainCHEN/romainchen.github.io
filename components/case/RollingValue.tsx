/**
 * A metric value, set as written.
 *
 * It used to roll up from 0 when it first came into view. A figure that
 * counts up is a flourish: it shows nothing about the project it measures,
 * so the value is simply there, in every medium and at every scroll
 * position.
 */
export function RollingValue({ value }: { value: string }) {
  return <span className="whitespace-nowrap">{value}</span>;
}
