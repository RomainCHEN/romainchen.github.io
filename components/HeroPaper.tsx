'use client';

import { useEffect, useRef } from 'react';
import type { WebGLRenderer } from 'three';

/** Where the lamp rests when no pointer is over the first screen, as a share of its size. */
const REST = { x: 0.26, y: 0.3 };

/**
 * What the lamp adds at full light, per theme.
 *
 * On the dark ground the paper is lit: the lamp raises it by a little under
 * 9% of full scale at its brightest, which keeps the identity line above 7:1
 * over the lit patch. On the light ground there is no headroom to brighten,
 * so the lamp's pool shows as the paper's own relief coming up under it, with
 * a warm cast and a little shade on the fibres that face away; outside the
 * pool the paper is the page's own ground. Both are scaled to the ground
 * colour read from the stylesheet, so the paper never shows an edge against
 * the page.
 */
const DARK = { lift: [0.072, 0.0675, 0.0585], relief: 0.35, shade: 0, pool: 0 };
const LIGHT = { lift: [0.03, 0.017, -0.014], relief: 0.16, shade: 0.12, pool: 1 };

/** How much of the lamp's travel is covered each frame. */
const EASE = 0.12;

const VERTEX = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }';

const FRAGMENT = `
  precision highp float;
  varying vec2 vUv;
  uniform vec2 uRes; uniform vec2 uLight; uniform vec3 uBase; uniform vec3 uLift;
  uniform float uRelief; uniform float uShade; uniform float uPool;
  float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
  float noise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y); }
  float fbm(vec2 p){ float a = 0.5, s = 0.0; for (int i = 0; i < 4; i++) { s += a * noise(p); p *= 2.03; a *= 0.5; } return s; }
  float height(vec2 p){
    float a = 0.35; mat2 r = mat2(cos(a), -sin(a), sin(a), cos(a));
    vec2 q = r * p;
    float fibres = fbm(q * vec2(0.03, 0.32));
    float grain = fbm(p * 0.85);
    float cloud = fbm(p * 0.005);
    return fibres * 0.5 + grain * 0.32 + cloud * 0.7;
  }
  void main(){
    // CSS pixels from the top left, so the paper looks the same at any pixel ratio.
    vec2 p = vec2(vUv.x, 1.0 - vUv.y) * uRes; float e = 1.0;
    float h = height(p); float hx = height(p + vec2(e, 0.0)); float hy = height(p + vec2(0.0, e));
    vec3 n = normalize(vec3((h - hx) * 2.2, (h - hy) * 2.2, 1.0));
    vec3 L = normalize(vec3(uLight - p, 300.0 * uRes.y / 900.0));
    float diff = max(dot(n, L), 0.0);
    float dist = length(uLight - p) / max(uRes.x, uRes.y);
    float fall = exp(-dist * dist * 4.5);
    // The paper's own texture thins out toward its foot, where it meets the page.
    float edge = smoothstep(0.0, 0.14, p.y / uRes.y);
    // On the light ground the relief is drawn only where the lamp falls, so
    // the pool is seen as the paper's texture coming up under it.
    vec3 col = uBase + uLift * diff * fall - uBase * uShade * (1.0 - diff) * fall
      + uBase * (h - 0.55) * uRelief * edge * mix(1.0, fall, uPool);
    gl_FragColor = vec4(col, 1.0);
  }`;

/**
 * The first screen's paper: black card stock whose fibres catch a lamp, drawn
 * with Three.js behind the statement.
 *
 * Three is loaded on demand, so the statement is on screen before the paper
 * is; the paper then fades in over 600ms. The lamp follows the pointer with a
 * little easing and goes back to the upper left when the pointer leaves the
 * first screen. A frame is drawn only while the lamp is moving, the first
 * screen is in view and the tab is showing. Under reduced motion the paper is
 * drawn once, at rest.
 *
 * Without WebGL nothing is drawn and the page keeps its flat ground, which is
 * what the stylesheet gives for free; the canvas stays hidden.
 */
export function HeroPaper() {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = canvas.current;
    if (!el) return;
    const host = el.parentElement;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    let cancelled = false;
    let cleanup: (() => void) | undefined;

    (async () => {
      const { WebGLRenderer, ShaderMaterial, PlaneGeometry, Scene, Mesh, OrthographicCamera, Vector2, Vector3 } =
        await import('three');
      if (cancelled || !host) return;

      let renderer: WebGLRenderer;
      try {
        renderer = new WebGLRenderer({ canvas: el, antialias: false, alpha: false, powerPreference: 'low-power' });
      } catch {
        // No WebGL: the flat ground is the intended fallback, so the canvas is left hidden.
        return;
      }

      const uniforms = {
        uRes: { value: new Vector2(1, 1) },
        uLight: { value: new Vector2(0, 0) },
        uBase: { value: new Vector3() },
        uLift: { value: new Vector3() },
        uRelief: { value: 0 },
        uShade: { value: 0 },
        uPool: { value: 0 },
      };
      const material = new ShaderMaterial({ uniforms, vertexShader: VERTEX, fragmentShader: FRAGMENT });
      const geometry = new PlaneGeometry(2, 2);
      const scene = new Scene();
      scene.add(new Mesh(geometry, material));
      const camera = new OrthographicCamera(-1, 1, 1, -1, 0, 1);

      const light = uniforms.uLight.value;
      const target = new Vector2();
      let frame = 0;
      let onScreen = true;
      let shown = false;

      const theme = () => {
        const hex = getComputedStyle(document.documentElement).getPropertyValue('--ground').trim();
        if (!/^#[0-9a-f]{6}$/i.test(hex)) throw new Error(`HeroPaper: --ground is not a hex colour: "${hex}"`);
        const n = parseInt(hex.slice(1), 16);
        const dark = document.documentElement.classList.contains('dark');
        const tone = dark ? DARK : LIGHT;
        uniforms.uBase.value.set(((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255);
        uniforms.uLift.value.set(tone.lift[0], tone.lift[1], tone.lift[2]);
        uniforms.uRelief.value = tone.relief;
        uniforms.uShade.value = tone.shade;
        uniforms.uPool.value = tone.pool;
      };

      const draw = () => {
        renderer.render(scene, camera);
        if (!shown) {
          shown = true;
          host.dataset.on = 'true';
        }
      };

      const tick = () => {
        frame = 0;
        if (!onScreen || document.hidden) return;
        light.lerp(target, EASE);
        if (light.distanceTo(target) < 0.5) light.copy(target);
        draw();
        if (!light.equals(target)) frame = window.requestAnimationFrame(tick);
      };

      const wake = () => {
        if (!frame && onScreen && !document.hidden) frame = window.requestAnimationFrame(tick);
      };

      const size = () => {
        const width = el.clientWidth;
        const height = el.clientHeight;
        if (!width || !height) return false;
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.setSize(width, height, false);
        uniforms.uRes.value.set(width, height);
        return true;
      };

      const rest = () => target.set(uniforms.uRes.value.x * REST.x, uniforms.uRes.value.y * REST.y);

      const onMove = (event: PointerEvent) => {
        const box = el.getBoundingClientRect();
        const x = event.clientX - box.left;
        const y = event.clientY - box.top;
        if (x < 0 || y < 0 || x > box.width || y > box.height) {
          rest();
        } else {
          target.set(x, y);
        }
        wake();
      };

      const onResize = () => {
        if (!size()) return;
        rest();
        light.copy(target);
        draw();
      };

      theme();
      if (!size()) return;
      rest();
      light.copy(target);
      draw();

      const observer = new ResizeObserver(onResize);
      observer.observe(el);
      const visibility = new IntersectionObserver((entries) => {
        onScreen = entries.some((entry) => entry.isIntersecting);
        if (onScreen) wake();
      });
      visibility.observe(el);
      // The theme is a class on <html>, set by the boot script and by the toggle.
      const scheme = new MutationObserver(() => {
        theme();
        draw();
      });
      scheme.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
      const onVisibility = () => wake();
      const onLost = () => {
        shown = false;
        host.dataset.on = 'false';
      };

      document.addEventListener('visibilitychange', onVisibility);
      el.addEventListener('webglcontextlost', onLost);
      el.addEventListener('webglcontextrestored', onVisibility);
      if (!reduce.matches) {
        window.addEventListener('pointermove', onMove, { passive: true });
        document.documentElement.addEventListener('pointerleave', onResize);
        window.addEventListener('blur', onResize);
      }

      cleanup = () => {
        if (frame) window.cancelAnimationFrame(frame);
        observer.disconnect();
        visibility.disconnect();
        scheme.disconnect();
        document.removeEventListener('visibilitychange', onVisibility);
        el.removeEventListener('webglcontextlost', onLost);
        el.removeEventListener('webglcontextrestored', onVisibility);
        window.removeEventListener('pointermove', onMove);
        document.documentElement.removeEventListener('pointerleave', onResize);
        window.removeEventListener('blur', onResize);
        geometry.dispose();
        material.dispose();
        renderer.dispose();
      };
    })();

    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, []);

  return (
    <div className="hero-paper" aria-hidden="true">
      <canvas ref={canvas} />
    </div>
  );
}
