/**
 * Apple's official Product Bezels, unaltered, and where the screen sits in
 * each. Coordinates are in the source PNG's pixels, measured from its
 * transparent screen area (see public/devices/SOURCES.md); the webp on disk is
 * the same image scaled by half, so only proportions are used.
 *
 * `radius` is the screen's corner radius. `island`, where there is one, is the
 * Dynamic Island's box: the bezel PNG draws it opaque over the screen, so the
 * status bar keeps its items clear of it.
 */
export interface DeviceSpec {
  src: string;
  /** Source PNG size. */
  w: number;
  h: number;
  /** The transparent screen area. */
  screen: { x: number; y: number; w: number; h: number; radius: number };
  island?: { x: number; y: number; w: number; h: number };
  /** Points across the screen, so the status bar and content scale as on the device. */
  points: number;
}

export const DEVICES = {
  iphone: {
    src: '/devices/iphone-18-pro-black-portrait.webp',
    w: 1350,
    h: 2760,
    screen: { x: 72, y: 69, w: 1206, h: 2622, radius: 188 },
    island: { x: 534, y: 111, w: 283, h: 110 },
    points: 402,
  },
} as const satisfies Record<string, DeviceSpec>;

export type DeviceKind = keyof typeof DEVICES;
