import type { L, Locale } from '@/content/types';

interface Node {
  title: L;
  detail?: L;
  /** Machine steps are left unmarked; a check and a teacher decision are not. */
  tone?: 'check' | 'teacher';
}

interface Props {
  alt: L;
  online: Node[];
  offline: Node[];
  bandLabels: { online: L; offline: L };
  edgeLabels: { corrections: L; rules: L; repair: L };
  locale: Locale;
}

/**
 * The two loops, drawn as one circuit.
 *
 * The online band runs left to right and the offline band runs right to left, so
 * the two long connectors close the circuit the way the report draws it: a
 * correction leaves the teacher's decision, and an accepted rule comes back into
 * prompt assembly.
 *
 * Drawn in the site's own marks. The teacher's decisions and the corrections
 * that leave them are the red pen, because in PaperCraft that is literally what
 * they are. A program check is a dashed outline, the convention PaperCraft's
 * own concept figure uses, so it is told apart by shape rather than by a second
 * colour. Everything else is ink on paper. Every colour is a CSS variable, so
 * the dark theme needs no second version.
 *
 * The text in the figure is the figure's content, set at reading size: the
 * viewBox is drawn 1:1, and below that width the figure scrolls sideways in
 * its own region rather than shrinking its type below 14px.
 *
 * Content contract, since the connectors have to start and end somewhere
 * specific: the online band carries one node toned `check` and one toned
 * `teacher`, with generation immediately before the check and prompt assembly
 * second; the offline band is written in work order [ log, …, accepted ] and
 * drawn right to left.
 */

const W = 880;
const M = 14;
const GAP = 16;
const NODE_H = 62;
const ONLINE_Y = 56;
const OFFLINE_Y = 236;
/** The two cross-band runs sit in the open gap between the two bands. */
const CROSS_Y = 192;

const RED = 'var(--mark-red)';
const RED_TINT = 'color-mix(in oklab, var(--mark-red) 9%, var(--raise))';

/**
 * Evenly place `count` nodes across the band. With `reverse`, index 0 sits at
 * the right edge, which is how the offline band runs: its first step is the one
 * the teacher's decision produces.
 */
function layout(count: number, y: number, reverse = false) {
  const usable = W - M * 2;
  const width = (usable - GAP * (count - 1)) / count;
  return Array.from({ length: count }, (_, i) => {
    const x = reverse ? W - M - width - i * (width + GAP) : M + i * (width + GAP);
    return { x, w: width, cx: x + width / 2, y };
  });
}

function Band({
  label,
  nodes,
  boxes,
  locale,
  labelPosition = 'top',
}: {
  label: L;
  nodes: Node[];
  boxes: ReturnType<typeof layout>;
  locale: Locale;
  labelPosition?: 'top' | 'bottom';
}) {
  const labelY = labelPosition === 'bottom' ? boxes[0].y + NODE_H + 26 : boxes[0].y - 22;
  return (
    <>
      <text x={M} y={labelY} className="fill-ink-soft text-[14px]">
        {label[locale]}
      </text>
      {nodes.map((node, i) => {
        const box = boxes[i];
        const teacher = node.tone === 'teacher';
        const check = node.tone === 'check';
        return (
          <g key={node.title.en}>
            <rect
              x={box.x}
              y={box.y}
              width={box.w}
              height={NODE_H}
              rx={3}
              vectorEffect="non-scaling-stroke"
              strokeWidth={teacher ? 2 : 1}
              strokeDasharray={check ? '5 4' : undefined}
              style={{
                fill: teacher ? RED_TINT : 'var(--raise)',
                stroke: teacher ? RED : check ? 'var(--ink-soft)' : 'var(--rule-strong)',
              }}
            />
            <text
              x={box.cx}
              y={node.detail ? box.y + 26 : box.y + 37}
              textAnchor="middle"
              className="fill-ink text-[15px]"
            >
              {node.title[locale]}
            </text>
            {node.detail ? (
              <text x={box.cx} y={box.y + 46} textAnchor="middle" className="fill-muted text-[14px]">
                {node.detail[locale]}
              </text>
            ) : null}
          </g>
        );
      })}
    </>
  );
}

export function LoopDiagram({ alt, online, offline, bandLabels, edgeLabels, locale }: Props) {
  const top = layout(online.length, ONLINE_Y);
  const bottom = layout(offline.length, OFFLINE_Y, true);
  const mid = NODE_H / 2;

  const teacherIdx = online.findIndex((n) => n.tone === 'teacher');
  const checksIdx = online.findIndex((n) => n.tone === 'check');
  const teacher = top[Math.max(0, teacherIdx)];
  const checks = top[Math.max(0, checksIdx)];
  const generate = top[Math.max(0, checksIdx - 1)];
  const assembly = top[1] ?? top[0];
  const log = bottom[0];
  const accepted = bottom[bottom.length - 1];

  return (
    <div tabIndex={0} role="region" aria-label={alt[locale]} className="overflow-x-auto">
      <svg
        viewBox={`0 0 ${W} 352`}
        width="100%"
        style={{ minWidth: W }}
        role="img"
        aria-label={alt[locale]}
        className="h-auto font-sans"
      >
        <title>{alt[locale]}</title>
        <defs>
          <marker id="pc-flow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5" markerHeight="5" orient="auto">
            <path d="M0,0 L8,4 L0,8 z" style={{ fill: 'var(--ink-soft)' }} />
          </marker>
          <marker id="pc-loop" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5" markerHeight="5" orient="auto">
            <path d="M0,0 L8,4 L0,8 z" style={{ fill: RED }} />
          </marker>
        </defs>

        <Band label={bandLabels.online} nodes={online} boxes={top} locale={locale} labelPosition="top" />
        <Band
          label={bandLabels.offline}
          nodes={offline}
          boxes={bottom}
          locale={locale}
          labelPosition="bottom"
        />

        {/* Left-to-right flow inside the online band. */}
        {top.slice(0, -1).map((box, i) => (
          <line
            key={`of-${online[i].title.en}`}
            x1={box.x + box.w + 2}
            y1={box.y + mid}
            x2={top[i + 1].x - 2}
            y2={top[i + 1].y + mid}
            markerEnd="url(#pc-flow)"
            strokeWidth={1}
            vectorEffect="non-scaling-stroke"
            style={{ stroke: 'var(--ink-soft)' }}
          />
        ))}

        {/* Right-to-left flow inside the offline band. The band is laid out in
            reverse, so the next node is the one to the left. */}
        {bottom.slice(0, -1).map((box, i) => (
          <line
            key={`ff-${offline[i].title.en}`}
            x1={box.x - 2}
            y1={box.y + mid}
            x2={bottom[i + 1].x + bottom[i + 1].w + 2}
            y2={bottom[i + 1].y + mid}
            markerEnd="url(#pc-flow)"
            strokeWidth={1}
            vectorEffect="non-scaling-stroke"
            style={{ stroke: 'var(--ink-soft)' }}
          />
        ))}

        {/* Bounded repair: the checks send a draft back to generation. */}
        <path
          d={`M ${checks.cx} ${ONLINE_Y + NODE_H} V 142 H ${generate.cx} V ${ONLINE_Y + NODE_H + 2}`}
          fill="none"
          markerEnd="url(#pc-flow)"
          strokeWidth={1}
          strokeDasharray="5 4"
          vectorEffect="non-scaling-stroke"
          style={{ stroke: 'var(--ink-soft)' }}
        />
        <text
          x={(checks.cx + generate.cx) / 2}
          y={136}
          textAnchor="middle"
          className="fill-muted text-[14px]"
        >
          {edgeLabels.repair[locale]}
        </text>

        {/* The two connectors that close the circuit, in the red pen. */}
        <path
          d={`M ${teacher.cx} ${ONLINE_Y + NODE_H} V ${CROSS_Y} H ${log.cx} V ${OFFLINE_Y - 2}`}
          fill="none"
          markerEnd="url(#pc-loop)"
          strokeWidth={2}
          vectorEffect="non-scaling-stroke"
          style={{ stroke: RED }}
        />
        <text
          x={teacher.cx - 8}
          y={CROSS_Y - 8}
          textAnchor="end"
          className="text-[14px]"
          style={{ fill: RED }}
        >
          {edgeLabels.corrections[locale]}
        </text>

        <path
          d={`M ${accepted.cx} ${OFFLINE_Y} V ${CROSS_Y} H ${assembly.cx} V ${ONLINE_Y + NODE_H + 2}`}
          fill="none"
          markerEnd="url(#pc-loop)"
          strokeWidth={2}
          vectorEffect="non-scaling-stroke"
          style={{ stroke: RED }}
        />
        <text
          x={(accepted.cx + assembly.cx) / 2}
          y={CROSS_Y - 8}
          textAnchor="middle"
          className="text-[14px]"
          style={{ fill: RED }}
        >
          {edgeLabels.rules[locale]}
        </text>
      </svg>
    </div>
  );
}
