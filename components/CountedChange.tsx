/**
 * A changed figure, "a → b".
 *
 * It used to count from the first number to the second when it came into
 * view. The count was a flourish over text that was already correct, so both
 * numbers are simply written.
 */
export function CountedChange({ from, to }: { from: number; to: number }) {
  return (
    <span className="whitespace-nowrap">
      {from} → {to}
    </span>
  );
}
