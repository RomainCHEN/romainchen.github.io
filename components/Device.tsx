import Image from 'next/image';
import { DEVICES, type DeviceKind } from '@/lib/devices';
import './device.css';

/**
 * A device in Apple's official bezel: the bezel PNG lies on top, the screen
 * content sits under its transparent screen area, clipped to the screen's
 * corner radius. The Dynamic Island is part of the bezel image, so it covers
 * the content as on the device.
 *
 * The status bar follows iOS: 9:41 on the leading side, cellular, Wi-Fi and
 * battery on the trailing side, in the system face with tabular figures.
 * Content runs under it; `tone` picks white glyphs for a dark top edge.
 *
 * Every size is a fraction of `width`, so the device scales as one piece.
 */
export function Device({
  kind,
  width,
  tone = 'dark',
  className,
  style,
  children,
}: {
  kind: DeviceKind;
  /** Device width in CSS px. */
  width: number;
  /** Glyph colour of the status bar: dark on a light top edge, light on a dark one. */
  tone?: 'dark' | 'light';
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}) {
  const d = DEVICES[kind];
  const u = width / d.w;
  const s = d.screen;
  const island = 'island' in d ? d.island : undefined;
  const pt = (s.w * u) / d.points; // one point, in CSS px
  // Beside an island the time and the glyphs each centre in the ear left of
  // it and right of it, on the island's midline. Without one they sit at the
  // screen's edges in a 24pt bar.
  const ear = island ? (island.x - s.x) * u : undefined;
  const barH = island ? (island.y + island.h / 2 - s.y) * 2 * u : 24 * pt;

  return (
    <div
      className={`device ${className ?? ''}`.trim()}
      data-device={kind}
      style={{ ...style, width, aspectRatio: `${d.w} / ${d.h}` }}
    >
      <div
        className="device-screen"
        style={{
          left: s.x * u,
          top: s.y * u,
          width: s.w * u,
          height: s.h * u,
          borderRadius: s.radius * u,
        }}
      >
        {children}
        <div
          className="device-bar"
          data-tone={tone}
          aria-hidden="true"
          style={{ height: barH, paddingInline: ear ? 0 : 20 * pt, fontSize: (ear ? 17 : 13) * pt }}
        >
          <span className="device-time" style={{ width: ear }}>
            9:41
          </span>
          <span className="device-glyphs" style={{ width: ear, gap: 5 * pt, height: (ear ? 12 : 10) * pt }}>
            <Cellular />
            <Wifi />
            <Battery />
          </span>
        </div>
      </div>
      <Image
        src={d.src}
        alt=""
        aria-hidden="true"
        width={d.w / 2}
        height={d.h / 2}
        className="device-bezel"
        draggable={false}
      />
    </div>
  );
}

function Cellular() {
  return (
    <svg viewBox="0 0 18 12" height="100%" fill="currentColor">
      <rect x="0" y="7.5" width="3" height="4.5" rx="0.9" />
      <rect x="5" y="5" width="3" height="7" rx="0.9" />
      <rect x="10" y="2.5" width="3" height="9.5" rx="0.9" />
      <rect x="15" y="0" width="3" height="12" rx="0.9" />
    </svg>
  );
}

function Wifi() {
  return (
    <svg viewBox="0 0 16 12" height="100%" fill="currentColor">
      <path d="M8 2.3c2.3 0 4.4.9 6 2.4l1.2-1.2A10.2 10.2 0 0 0 8 .5C5.2.5 2.6 1.6.8 3.5L2 4.7a8.4 8.4 0 0 1 6-2.4Z" />
      <path d="M8 5.8c1.3 0 2.5.5 3.5 1.4l1.2-1.2A6.8 6.8 0 0 0 8 4c-1.8 0-3.5.7-4.7 2l1.2 1.2c1-.9 2.2-1.4 3.5-1.4Z" />
      <path d="M8 9.2c.4 0 .8.1 1.1.4L8 11.5 6.9 9.6c.3-.3.7-.4 1.1-.4Z" />
    </svg>
  );
}

function Battery() {
  return (
    <svg viewBox="0 0 27 12" height="100%" fill="currentColor">
      <rect x="0.5" y="0.5" width="23" height="11" rx="3.2" fill="none" stroke="currentColor" strokeOpacity="0.4" />
      <rect x="2" y="2" width="20" height="8" rx="2" />
      <path d="M25 4v4c.8-.3 1.4-1.1 1.4-2S25.8 4.3 25 4Z" fillOpacity="0.45" />
    </svg>
  );
}
