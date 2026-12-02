// @ts-nocheck -- vendored React Bits file; unused-variable checks relaxed
"use client";

import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
  useSyncExternalStore,
  type CSSProperties,
  type ReactNode,
} from "react";
import * as THREE from "three";
import { cn } from "@/lib/utils";

export type StardustCursorBlend = "light" | "ink";

export type StardustCursorShape = "round" | "square";

export interface StardustCursorProps {
  colors?: [string, string];
  blend?: StardustCursorBlend;
  shape?: StardustCursorShape;
  dotSize?: number;
  sizeVariance?: number;
  density?: number;
  spread?: number;
  grain?: number;
  cycle?: number;
  life?: number;
  softness?: number;
  highlight?: number;
  echo?: number;
  echoOffset?: number;
  force?: number;
  radius?: number;
  swirl?: number;
  turbulence?: number;
  momentum?: number;
  drift?: number;
  wind?: number;
  windAngle?: number;
  opacity?: number;
  puff?: boolean;
  puffSize?: number;
  puffForce?: number;
  maxParticles?: number;
  autoplay?: boolean;
  autoplaySpeed?: number;
  idleDelay?: number;
  intro?: boolean;
  interactive?: boolean;
  disabled?: boolean;
  quality?: number;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
}

export interface StardustCursorHandle {
  puff: (x?: number, y?: number, angle?: number) => void;
  clear: () => void;
}

type Settings = Required<Omit<StardustCursorProps, "className" | "style" | "children">> & { reduced: boolean };

interface Controller {
  sync: () => void;
  puff: (x?: number, y?: number, angle?: number) => void;
  clear: () => void;
  destroy: () => void;
}

interface Lab {
  l: number;
  a: number;
  b: number;
}

interface Pair {
  read: THREE.WebGLRenderTarget;
  write: THREE.WebGLRenderTarget;
}

interface Puff {
  x: number;
  y: number;
  angle: number;
  age: number;
}

type Source = "none" | "pointer" | "ghost" | "script";

type Filter = typeof THREE.LinearFilter | typeof THREE.NearestFilter;

const PUFF_TIME = 0.22;

const quadVertex = `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`;

const splatFragment = `
uniform sampler2D uVelocity;
uniform vec2 uSize;
uniform vec4 uSegment;
uniform vec2 uTarget;
uniform float uRadius;
uniform float uMix;
uniform float uWake;
uniform vec4 uPuff;
uniform vec2 uPuffVelocity;
varying vec2 vUv;
void main() {
  vec4 state = texture2D(uVelocity, vUv);
  vec2 velocity = state.xy;
  vec2 q = vUv * uSize;
  vec2 a = uSegment.xy;
  vec2 ab = uSegment.zw - a;
  float h = clamp(dot(q - a, ab) / max(dot(ab, ab), 0.0001), 0.0, 1.0);
  vec2 d = q - a - ab * h;
  float g = exp(-dot(d, d) / (uRadius * uRadius));
  velocity += (uTarget - velocity) * g * uMix;
  vec2 e = q - uPuff.xy;
  float p = exp(-dot(e, e) / (uPuff.z * uPuff.z)) * uPuff.w;
  velocity += uPuffVelocity * p;
  gl_FragColor = vec4(velocity, max(state.z, max(g * uWake, p)), 1.0);
}
`;

const curlFragment = `
uniform sampler2D uVelocity;
uniform vec2 uTexel;
uniform float uCell;
varying vec2 vUv;
void main() {
  float l = texture2D(uVelocity, vUv - vec2(uTexel.x, 0.0)).y;
  float r = texture2D(uVelocity, vUv + vec2(uTexel.x, 0.0)).y;
  float b = texture2D(uVelocity, vUv - vec2(0.0, uTexel.y)).x;
  float t = texture2D(uVelocity, vUv + vec2(0.0, uTexel.y)).x;
  gl_FragColor = vec4((r - l - t + b) / (2.0 * uCell), 0.0, 0.0, 1.0);
}
`;

const vorticityFragment = `
uniform sampler2D uVelocity;
uniform sampler2D uCurl;
uniform vec2 uTexel;
uniform vec2 uSize;
uniform float uCell;
uniform float uStrength;
uniform float uTurbulence;
uniform float uTime;
uniform float uDt;
varying vec2 vUv;

float hash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float stream(vec2 p, float t) {
  return noise(p + vec2(t * 0.17, -t * 0.11)) + 0.5 * noise(p * 2.03 + vec2(-t * 0.23, t * 0.19) + 7.1);
}

vec2 swirl(vec2 p, float t) {
  float e = 0.05;
  float n = stream(p + vec2(0.0, e), t) - stream(p - vec2(0.0, e), t);
  float m = stream(p + vec2(e, 0.0), t) - stream(p - vec2(e, 0.0), t);
  return vec2(n, -m) / (2.0 * e);
}

void main() {
  float l = abs(texture2D(uCurl, vUv - vec2(uTexel.x, 0.0)).x);
  float r = abs(texture2D(uCurl, vUv + vec2(uTexel.x, 0.0)).x);
  float b = abs(texture2D(uCurl, vUv - vec2(0.0, uTexel.y)).x);
  float t = abs(texture2D(uCurl, vUv + vec2(0.0, uTexel.y)).x);
  float c = texture2D(uCurl, vUv).x;
  vec2 g = vec2(r - l, t - b);
  vec2 n = g / (length(g) + 0.00001);
  vec4 state = texture2D(uVelocity, vUv);
  vec2 velocity = state.xy + vec2(n.y, -n.x) * c * uStrength * uCell * uDt;
  velocity += swirl(vUv * uSize / 240.0, uTime) * uTurbulence * state.z * uDt;
  gl_FragColor = vec4(clamp(velocity, vec2(-8000.0), vec2(8000.0)), state.z, 1.0);
}
`;

const divergenceFragment = `
uniform sampler2D uVelocity;
uniform vec2 uTexel;
uniform float uCell;
varying vec2 vUv;
void main() {
  float l = texture2D(uVelocity, vUv - vec2(uTexel.x, 0.0)).x;
  float r = texture2D(uVelocity, vUv + vec2(uTexel.x, 0.0)).x;
  float b = texture2D(uVelocity, vUv - vec2(0.0, uTexel.y)).y;
  float t = texture2D(uVelocity, vUv + vec2(0.0, uTexel.y)).y;
  gl_FragColor = vec4((r - l + t - b) / (2.0 * uCell), 0.0, 0.0, 1.0);
}
`;

const scaleFragment = `
uniform sampler2D uSource;
uniform float uScale;
varying vec2 vUv;
void main() {
  gl_FragColor = texture2D(uSource, vUv) * uScale;
}
`;

const pressureFragment = `
uniform sampler2D uPressure;
uniform sampler2D uDivergence;
uniform vec2 uTexel;
uniform float uCell;
varying vec2 vUv;
void main() {
  float l = texture2D(uPressure, vUv - vec2(uTexel.x, 0.0)).x;
  float r = texture2D(uPressure, vUv + vec2(uTexel.x, 0.0)).x;
  float b = texture2D(uPressure, vUv - vec2(0.0, uTexel.y)).x;
  float t = texture2D(uPressure, vUv + vec2(0.0, uTexel.y)).x;
  float divergence = texture2D(uDivergence, vUv).x;
  gl_FragColor = vec4((l + r + b + t - divergence * uCell * uCell) * 0.25, 0.0, 0.0, 1.0);
}
`;

const gradientFragment = `
uniform sampler2D uPressure;
uniform sampler2D uVelocity;
uniform vec2 uTexel;
uniform float uCell;
varying vec2 vUv;
void main() {
  float l = texture2D(uPressure, vUv - vec2(uTexel.x, 0.0)).x;
  float r = texture2D(uPressure, vUv + vec2(uTexel.x, 0.0)).x;
  float b = texture2D(uPressure, vUv - vec2(0.0, uTexel.y)).x;
  float t = texture2D(uPressure, vUv + vec2(0.0, uTexel.y)).x;
  vec4 state = texture2D(uVelocity, vUv);
  gl_FragColor = vec4(state.xy - vec2(r - l, t - b) / (2.0 * uCell), state.z, 1.0);
}
`;

const advectFragment = `
uniform sampler2D uVelocity;
uniform vec2 uSize;
uniform float uDt;
uniform float uDissipation;
uniform float uSettle;
varying vec2 vUv;
void main() {
  vec2 velocity = texture2D(uVelocity, vUv).xy;
  vec4 moved = texture2D(uVelocity, vUv - uDt * velocity / uSize);
  gl_FragColor = vec4(moved.xy / (1.0 + uDissipation * uDt), moved.z * exp(-uSettle * uDt), 1.0);
}
`;

const dyeFragment = `
uniform sampler2D uDye;
uniform sampler2D uVelocity;
uniform vec2 uSize;
uniform vec2 uWind;
uniform float uDt;
uniform float uDecay;
uniform float uCool;
uniform vec4 uSegment;
uniform vec2 uDir;
uniform float uArc;
uniform float uGrain;
uniform float uTone;
uniform float uSpread;
uniform float uPaint;
uniform vec4 uPuff;
varying vec2 vUv;

float hash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}

void main() {
  vec2 velocity = texture2D(uVelocity, vUv).xy + uWind;
  vec4 dye = texture2D(uDye, vUv - uDt * velocity / uSize);
  float density = max(dye.x - uDt * uDecay, 0.0);
  float heat = dye.y * exp(-uDt * uCool);
  vec2 q = vUv * uSize;
  vec2 a = uSegment.xy;
  vec2 ab = uSegment.zw - a;
  float h = clamp(dot(q - a, ab) / max(dot(ab, ab), 0.0001), 0.0, 1.0);
  vec2 d = q - a - ab * h;
  vec2 rel = q - uSegment.zw;
  float along = uArc + dot(rel, uDir);
  float across = dot(rel, vec2(-uDir.y, uDir.x));
  float width = uSpread * (0.8 + 0.4 * noise(vec2(along / 64.0, 3.7)));
  float g = exp(-dot(d, d) / (width * width)) * uPaint;
  float streak = noise(vec2(along / 130.0, across / 7.0)) * 0.65 + noise(vec2(along / 55.0, across / 3.6) + 9.1) * 0.35;
  g *= mix(1.0 - uGrain, 1.0, smoothstep(0.32, 0.68, streak));
  vec2 e = q - uPuff.xy;
  float p = exp(-dot(e, e) / (uPuff.z * uPuff.z)) * uPuff.w;
  float add = min(1.0, 1.6 * max(g, p));
  float tone = mix(dye.z, uTone, clamp((add - density) / max(add, 0.001), 0.0, 1.0));
  density = max(density, add);
  heat = max(heat, add);
  gl_FragColor = vec4(density, heat, tone, 1.0);
}
`;

const particleFragment = `
uniform sampler2D uState;
uniform sampler2D uVelocity;
uniform sampler2D uDye;
uniform vec2 uSize;
uniform vec2 uWind;
uniform float uSpacing;
uniform float uDt;
uniform float uTime;
uniform float uDrift;
uniform float uLifespan;
varying vec2 vUv;

vec2 hash2(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.103, 0.0973));
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.xx + p3.yz) * p3.zy);
}

vec2 drift(vec2 q, float t) {
  vec2 k1 = vec2(0.0123, 0.0071);
  vec2 k2 = vec2(-0.0068, 0.0137);
  vec2 k3 = vec2(0.0191, -0.0153);
  vec2 grad = k1 * cos(dot(q, k1) + t * 0.31) + k2 * cos(dot(q, k2) - t * 0.23) * 0.8 + k3 * cos(dot(q, k3) + t * 0.41) * 0.45;
  return vec2(grad.y, -grad.x) * 50.0;
}

void main() {
  vec2 cell = floor(gl_FragCoord.xy);
  vec2 jitter = hash2(cell);
  vec2 home = (cell + 0.5 + (jitter - 0.5) * 0.72) * uSpacing / uSize;
  vec4 state = texture2D(uState, vUv);
  float lifespan = uLifespan * (0.7 + 0.6 * hash2(cell + 19.7).x);
  if (state.w < 0.5 || state.z > lifespan || texture2D(uDye, state.xy).x < 0.003) {
    gl_FragColor = vec4(home, 0.0, 1.0);
    return;
  }
  vec2 v1 = texture2D(uVelocity, state.xy).xy + uWind;
  vec2 mid = state.xy + 0.5 * uDt * v1 / uSize;
  vec2 v2 = texture2D(uVelocity, mid).xy + uWind;
  state.xy += uDt * (v2 + drift(state.xy * uSize, uTime) * uDrift) / uSize;
  state.z += uDt;
  gl_FragColor = state;
}
`;

const pointVertex = `
uniform sampler2D uState;
uniform sampler2D uDye;
uniform float uColumns;
uniform float uLifespan;
uniform vec2 uOffset;
uniform float uSize;
uniform float uVariance;
uniform float uSoftness;
uniform float uHighlight;
uniform float uInk;
uniform float uOpacity;
uniform float uEcho;
uniform vec3 uHead;
uniform vec3 uTail;
varying vec4 vColor;
varying float vSize;

float hash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

vec2 hash2(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.103, 0.0973));
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.xx + p3.yz) * p3.zy);
}

vec3 labToLinear(vec3 c) {
  float l = c.x + 0.3963377774 * c.y + 0.2158037573 * c.z;
  float m = c.x - 0.1055613458 * c.y - 0.0638541728 * c.z;
  float s = c.x - 0.0894841775 * c.y - 1.2914855480 * c.z;
  l = l * l * l;
  m = m * m * m;
  s = s * s * s;
  return vec3(
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s
  );
}

vec3 encode(vec3 c) {
  c = clamp(c, 0.0, 1.0);
  return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
}

void main() {
  int columns = int(uColumns);
  ivec2 cell = ivec2(gl_VertexID % columns, gl_VertexID / columns);
  vec4 state = texelFetch(uState, cell, 0);
  vec4 dye = texture2D(uDye, state.xy);
  vec2 seed = vec2(cell);
  float threshold = 0.02 + 0.9 * pow(hash(seed), 1.4);
  float lifespan = uLifespan * (0.7 + 0.6 * hash2(seed + 19.7).x);
  float visible = smoothstep(threshold, threshold + uSoftness, dye.x) * smoothstep(0.0, 0.2, state.z) * (1.0 - smoothstep(lifespan - 0.35, lifespan, state.z));
  if (state.w < 0.5 || visible < 0.004) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    gl_PointSize = 0.0;
    vColor = vec4(0.0);
    vSize = 0.0;
    return;
  }
  gl_Position = vec4(state.xy * 2.0 - 1.0 + uOffset, 0.0, 1.0);
  float size = uSize * (1.0 + uVariance * (hash(seed + 17.31) - 0.5)) * (0.55 + 0.45 * smoothstep(0.0, 0.85, dye.x));
  gl_PointSize = max(size, 1.0);
  vSize = size;
  vec3 lab = mix(uHead, uTail, clamp(dye.z, 0.0, 1.0));
  float fresh = clamp(dye.y, 0.0, 1.0) * uHighlight;
  float lift = uInk > 0.5 ? min(lab.x, 0.3) : max(lab.x, 0.92);
  lab = vec3(mix(lab.x, lift, fresh), lab.yz * (1.0 - fresh * 0.4));
  if (uEcho > 0.0) lab = vec3(uInk > 0.5 ? mix(lab.x, 1.0, 0.45) : lab.x * 0.62, lab.yz * (uInk > 0.5 ? 0.7 : 1.15));
  float shade = 0.78 + 0.22 * hash(seed + 41.7);
  vColor = vec4(encode(labToLinear(lab)), visible * shade * uOpacity * (uEcho > 0.0 ? uEcho : 1.0));
}
`;

const pointFragment = `
uniform float uRound;
varying vec4 vColor;
varying float vSize;
void main() {
  float a = vColor.a;
  if (uRound > 0.5) {
    float r = length(gl_PointCoord * 2.0 - 1.0);
    a *= 1.0 - smoothstep(1.0 - min(2.0 / max(vSize, 1.0), 0.5), 1.0, r);
  }
  if (a <= 0.002) discard;
  gl_FragColor = vec4(vColor.rgb * a, a);
}
`;

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

const finite = (value: number, fallback: number) => (Number.isFinite(value) ? value : fallback);

const easeInOut = (t: number) => {
  const x = clamp(t, 0, 1);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(2 - 2 * x, 3) / 2;
};

const createRandom = (seed: number) => {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

const toLinear = (c: number) => (c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4));

const toLab = (r: number, g: number, b: number): Lab => {
  const lr = toLinear(r);
  const lg = toLinear(g);
  const lb = toLinear(b);
  const l = Math.cbrt(0.4122214708 * lr + 0.5363325363 * lg + 0.0514459929 * lb);
  const m = Math.cbrt(0.2119034982 * lr + 0.6806995451 * lg + 0.1073969566 * lb);
  const s = Math.cbrt(0.0883024619 * lr + 0.2817188376 * lg + 0.6299787005 * lb);
  return {
    l: 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    a: 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    b: 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
  };
};

let probe: CanvasRenderingContext2D | null = null;

const readColor = (value: string, fallback: Lab): Lab => {
  if (typeof document === "undefined" || !value) return fallback;
  if (typeof CSS !== "undefined" && typeof CSS.supports === "function" && !CSS.supports("color", value)) return fallback;
  if (!probe) {
    const surface = document.createElement("canvas");
    surface.width = 1;
    surface.height = 1;
    probe = surface.getContext("2d", { willReadFrequently: true });
  }
  if (!probe) return fallback;
  probe.clearRect(0, 0, 1, 1);
  probe.fillStyle = "#000";
  probe.fillStyle = value;
  probe.fillRect(0, 0, 1, 1);
  const data = probe.getImageData(0, 0, 1, 1).data;
  return toLab(data[0] / 255, data[1] / 255, data[2] / 255);
};

const subscribeToMotion = (notify: () => void) => {
  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  media.addEventListener("change", notify);
  return () => media.removeEventListener("change", notify);
};

const readMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const createStardust = (root: HTMLElement, settingsRef: { current: Settings }): Controller | null => {
  const doc = root.ownerDocument;
  const view = doc.defaultView ?? window;
  const canvas = doc.createElement("canvas");
  canvas.setAttribute("aria-hidden", "true");
  canvas.style.cssText = "position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none;z-index:20";
  root.appendChild(canvas);
  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, alpha: true, premultipliedAlpha: true, antialias: false });
  } catch {
    canvas.remove();
    return null;
  }
  renderer.setClearColor(0x000000, 0);
  renderer.autoClear = false;
  renderer.sortObjects = false;
  const stateType = renderer.extensions.has("EXT_color_buffer_float") ? THREE.FloatType : THREE.HalfFloatType;
  const fine = view.matchMedia("(pointer: fine)");
  const S = () => settingsRef.current;
  const now = () => performance.now() / 1000;
  const random = createRandom(0x51ab3d);

  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const quad = new THREE.PlaneGeometry(2, 2);
  const passScene = new THREE.Scene();
  const passMesh = new THREE.Mesh(quad);
  passMesh.frustumCulled = false;
  passScene.add(passMesh);

  const makeTarget = (w: number, h: number, type: THREE.TextureDataType, filter: Filter) =>
    new THREE.WebGLRenderTarget(w, h, {
      type,
      format: THREE.RGBAFormat,
      depthBuffer: false,
      stencilBuffer: false,
      generateMipmaps: false,
      minFilter: filter,
      magFilter: filter,
      wrapS: THREE.ClampToEdgeWrapping,
      wrapT: THREE.ClampToEdgeWrapping,
    });
  const makePair = (w: number, h: number, type: THREE.TextureDataType, filter: Filter): Pair => ({
    read: makeTarget(w, h, type, filter),
    write: makeTarget(w, h, type, filter),
  });
  const swap = (pair: Pair) => {
    const t = pair.read;
    pair.read = pair.write;
    pair.write = t;
  };

  const velocity = makePair(16, 16, THREE.HalfFloatType, THREE.LinearFilter);
  const pressure = makePair(16, 16, THREE.HalfFloatType, THREE.NearestFilter);
  const dye = makePair(16, 16, THREE.HalfFloatType, THREE.LinearFilter);
  const divergenceTarget = makeTarget(16, 16, THREE.HalfFloatType, THREE.NearestFilter);
  const curlTarget = makeTarget(16, 16, THREE.HalfFloatType, THREE.NearestFilter);
  let particles = makePair(1, 1, stateType, THREE.NearestFilter);

  const material = (fragmentShader: string, uniforms: Record<string, THREE.IUniform>) =>
    new THREE.ShaderMaterial({
      vertexShader: quadVertex,
      fragmentShader,
      uniforms,
      blending: THREE.NoBlending,
      depthTest: false,
      depthWrite: false,
    });
  const texel = new THREE.Vector2(1 / 16, 1 / 16);
  const size = new THREE.Vector2(1, 1);
  const wind = new THREE.Vector2();
  const cell = { value: 8 };
  const dtUniform = { value: 1 / 60 };
  const timeUniform = { value: 0 };
  const splatMaterial = material(splatFragment, {
    uVelocity: { value: null },
    uSize: { value: size },
    uSegment: { value: new THREE.Vector4() },
    uTarget: { value: new THREE.Vector2() },
    uRadius: { value: 80 },
    uMix: { value: 0 },
    uWake: { value: 0 },
    uPuff: { value: new THREE.Vector4(0, 0, 1, 0) },
    uPuffVelocity: { value: new THREE.Vector2() },
  });
  const curlMaterial = material(curlFragment, {
    uVelocity: { value: null },
    uTexel: { value: texel },
    uCell: cell,
  });
  const vorticityMaterial = material(vorticityFragment, {
    uVelocity: { value: null },
    uCurl: { value: curlTarget.texture },
    uTexel: { value: texel },
    uSize: { value: size },
    uCell: cell,
    uStrength: { value: 30 },
    uTurbulence: { value: 260 },
    uTime: timeUniform,
    uDt: dtUniform,
  });
  const divergenceMaterial = material(divergenceFragment, {
    uVelocity: { value: null },
    uTexel: { value: texel },
    uCell: cell,
  });
  const scaleMaterial = material(scaleFragment, {
    uSource: { value: null },
    uScale: { value: 0.8 },
  });
  const pressureMaterial = material(pressureFragment, {
    uPressure: { value: null },
    uDivergence: { value: divergenceTarget.texture },
    uTexel: { value: texel },
    uCell: cell,
  });
  const gradientMaterial = material(gradientFragment, {
    uPressure: { value: null },
    uVelocity: { value: null },
    uTexel: { value: texel },
    uCell: cell,
  });
  const advectMaterial = material(advectFragment, {
    uVelocity: { value: null },
    uSize: { value: size },
    uDt: dtUniform,
    uDissipation: { value: 1.3 },
    uSettle: { value: 0.7 },
  });
  const dyeMaterial = material(dyeFragment, {
    uDye: { value: null },
    uVelocity: { value: null },
    uSize: { value: size },
    uWind: { value: wind },
    uDt: dtUniform,
    uDecay: { value: 1.2 },
    uCool: { value: 1.6 },
    uSegment: { value: new THREE.Vector4() },
    uDir: { value: new THREE.Vector2(1, 0) },
    uArc: { value: 0 },
    uGrain: { value: 0.7 },
    uTone: { value: 0 },
    uSpread: { value: 60 },
    uPaint: { value: 0 },
    uPuff: { value: new THREE.Vector4(0, 0, 1, 0) },
  });
  const particleMaterial = material(particleFragment, {
    uState: { value: null },
    uVelocity: { value: null },
    uDye: { value: null },
    uSize: { value: size },
    uWind: { value: wind },
    uSpacing: { value: 4.6 },
    uDt: dtUniform,
    uTime: timeUniform,
    uDrift: { value: 0.1 },
    uLifespan: { value: 2 },
  });

  const pointMaterial = new THREE.ShaderMaterial({
    vertexShader: pointVertex,
    fragmentShader: pointFragment,
    uniforms: {
      uState: { value: null },
      uDye: { value: null },
      uColumns: { value: 1 },
      uLifespan: { value: 2.1 },
      uOffset: { value: new THREE.Vector2() },
      uSize: { value: 4 },
      uVariance: { value: 0.4 },
      uSoftness: { value: 0.16 },
      uHighlight: { value: 0.3 },
      uInk: { value: 0 },
      uOpacity: { value: 1 },
      uEcho: { value: 0 },
      uHead: { value: new THREE.Vector3(1, 0, 0) },
      uTail: { value: new THREE.Vector3(0.5, 0.05, -0.2) },
      uRound: { value: 1 },
    },
    transparent: true,
    depthTest: false,
    depthWrite: false,
  });
  const pointGeometry = new THREE.BufferGeometry();
  const points = new THREE.Points(pointGeometry, pointMaterial);
  points.frustumCulled = false;
  const pointScene = new THREE.Scene();
  pointScene.add(points);

  let columns = 0;
  let rows = 0;
  let spacing = 4.6;
  let raf = 0;
  let timer = 0;
  let last = 0;
  let destroyed = false;
  let visible = true;
  let seenOnce = false;
  let width = 1;
  let height = 1;
  let ratio = 1;
  let simWidth = 0;
  let simHeight = 0;
  let dyeWidth = 0;
  let dyeHeight = 0;
  let source: Source = "none";
  let blendKey = "";
  let colourKey = "";
  let arc = 0;
  let liveUntil = 0;
  let fluidUntil = 0;
  let painted = false;
  const queue: Puff[] = [];
  let active: Puff | null = null;

  const pointer = { x: 0, y: 0, inside: false, seen: false, leftAt: -1e9 };
  const emitter = { x: 0, y: 0, vx: 0, vy: 0, on: false };
  const touch = { x: 0, y: 0, at: 0, live: false };
  const ghost = { clock: 0, phase: random() * 40, ox: 0, oy: 0, nextPuff: 0 };
  const script = { on: false, t0: 0, duration: 1.9, ax: 0, ay: 0, bx: 0, by: 0, cx: 0, cy: 0, ex: 0, ey: 0 };

  const followable = () => {
    const s = S();
    return s.interactive && !s.disabled && !s.reduced && fine.matches;
  };

  const clearTarget = (target: THREE.WebGLRenderTarget) => {
    renderer.setRenderTarget(target);
    renderer.clear();
  };

  const clearFields = () => {
    for (const target of [velocity.read, velocity.write, pressure.read, pressure.write, dye.read, dye.write, divergenceTarget, curlTarget, particles.read, particles.write]) clearTarget(target);
    renderer.setRenderTarget(null);
  };

  const clearCanvas = () => {
    renderer.setRenderTarget(null);
    renderer.clear();
    painted = false;
  };

  const layout = () => {
    const s = S();
    const rect = root.getBoundingClientRect();
    const nextWidth = Math.max(1, rect.width);
    const nextHeight = Math.max(1, rect.height);
    const q = clamp(finite(s.quality, 1), 0.5, 1);
    const nextRatio = Math.min(view.devicePixelRatio || 1, 2) * q;
    const stride = 9 / q;
    const nextSimWidth = clamp(Math.round(nextWidth / stride), 16, 320);
    const nextSimHeight = clamp(Math.round(nextHeight / stride), 16, 320);
    const nextDyeWidth = clamp(Math.round(nextWidth / (stride / 2)), 16, 640);
    const nextDyeHeight = clamp(Math.round(nextHeight / (stride / 2)), 16, 640);
    const budget = clamp(finite(s.maxParticles, 160000), 4000, 400000);
    const nextSpacing = Math.max(4.6 / Math.sqrt(clamp(finite(s.density, 1.4), 0.1, 4)), Math.sqrt((nextWidth * nextHeight) / budget));
    const nextColumns = Math.max(1, Math.ceil(nextWidth / nextSpacing));
    const nextRows = Math.max(1, Math.ceil(nextHeight / nextSpacing));
    const sized = Math.abs(nextWidth - width) < 0.5 && Math.abs(nextHeight - height) < 0.5 && nextRatio === ratio;
    if (sized && nextSimWidth === simWidth && nextSimHeight === simHeight && nextColumns === columns && nextRows === rows && Math.abs(nextSpacing - spacing) < 0.01) return;
    width = nextWidth;
    height = nextHeight;
    ratio = nextRatio;
    spacing = nextSpacing;
    renderer.setPixelRatio(ratio);
    renderer.setSize(width, height, false);
    size.set(width, height);
    if (nextSimWidth !== simWidth || nextSimHeight !== simHeight) {
      simWidth = nextSimWidth;
      simHeight = nextSimHeight;
      for (const target of [velocity.read, velocity.write, pressure.read, pressure.write, divergenceTarget, curlTarget]) target.setSize(simWidth, simHeight);
      texel.set(1 / simWidth, 1 / simHeight);
    }
    if (nextDyeWidth !== dyeWidth || nextDyeHeight !== dyeHeight) {
      dyeWidth = nextDyeWidth;
      dyeHeight = nextDyeHeight;
      dye.read.setSize(dyeWidth, dyeHeight);
      dye.write.setSize(dyeWidth, dyeHeight);
    }
    if (nextColumns !== columns || nextRows !== rows) {
      columns = nextColumns;
      rows = nextRows;
      particles.read.dispose();
      particles.write.dispose();
      particles = makePair(columns, rows, stateType, THREE.NearestFilter);
      pointGeometry.dispose();
      pointGeometry.setAttribute("position", new THREE.BufferAttribute(new Float32Array(columns * rows), 1));
      pointGeometry.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 2);
      pointMaterial.uniforms.uColumns.value = columns;
    }
    particleMaterial.uniforms.uSpacing.value = spacing;
    cell.value = (width / simWidth + height / simHeight) / 2;
    clearFields();
    clearCanvas();
  };

  const colours = () => {
    const s = S();
    let computed = "";
    const pick = (value: string | undefined) => {
      const trimmed = (value ?? "").trim();
      if (trimmed && trimmed.toLowerCase() !== "currentcolor") return trimmed;
      if (!computed) computed = view.getComputedStyle(root).color;
      return computed;
    };
    const pair = Array.isArray(s.colors) ? s.colors : [];
    const a = pick(pair[0]);
    const b = pick(pair[1] ?? pair[0]);
    const key = `${a}|${b}`;
    if (key !== colourKey) {
      colourKey = key;
      const headLab = readColor(a, toLab(1, 0.62, 0.99));
      const tailLab = readColor(b, toLab(0.32, 0.15, 1));
      (pointMaterial.uniforms.uHead.value as THREE.Vector3).set(headLab.l, headLab.a, headLab.b);
      (pointMaterial.uniforms.uTail.value as THREE.Vector3).set(tailLab.l, tailLab.a, tailLab.b);
    }
    const next = s.blend === "ink" ? "ink" : "light";
    if (next === blendKey) return;
    blendKey = next;
    pointMaterial.blending = THREE.CustomBlending;
    pointMaterial.blendEquation = next === "ink" ? THREE.AddEquation : THREE.MaxEquation;
    pointMaterial.blendEquationAlpha = next === "ink" ? THREE.AddEquation : THREE.MaxEquation;
    pointMaterial.blendSrc = THREE.OneFactor;
    pointMaterial.blendSrcAlpha = THREE.OneFactor;
    pointMaterial.blendDst = THREE.OneMinusSrcAlphaFactor;
    pointMaterial.blendDstAlpha = THREE.OneMinusSrcAlphaFactor;
    pointMaterial.needsUpdate = true;
  };

  const ghostAt = (clock: number) => {
    const s = S();
    const ax = width * 0.34;
    const ay = height * 0.28;
    const reachPx = Math.max(1, Math.hypot(ax * 1.24, ay * 0.88));
    const t = clock * 1.5 * clamp(640 / reachPx, 0.6, 4) * clamp(finite(s.autoplaySpeed, 1), 0.1, 4) + ghost.phase;
    const decay = Math.exp(-clock / 0.8);
    return {
      x: width / 2 + ax * (0.62 * Math.sin(0.83 * t + 0.3) + 0.38 * Math.sin(1.97 * t + 1.7)) + ghost.ox * decay,
      y: height / 2 + ay * (0.58 * Math.sin(1.13 * t + 2.1) + 0.42 * Math.sin(0.51 * t + 0.4)) + ghost.oy * decay,
    };
  };

  const scriptAt = (time: number) => {
    const u = easeInOut((time - script.t0) / script.duration);
    const v = 1 - u;
    return {
      x: v * v * v * script.ax + 3 * v * v * u * script.bx + 3 * v * u * u * script.cx + u * u * u * script.ex,
      y: v * v * v * script.ay + 3 * v * v * u * script.by + 3 * v * u * u * script.cy + u * u * u * script.ey,
    };
  };

  const decide = (time: number): Source => {
    const s = S();
    if (s.disabled || s.reduced) return "none";
    if (followable() && pointer.inside) return "pointer";
    if (script.on) return "script";
    if (!s.autoplay || !seenOnce) return "none";
    if (followable() && pointer.seen && time - pointer.leftAt < Math.max(0, finite(s.idleDelay, 1.5))) return "none";
    return "ghost";
  };

  const switchSource = (next: Source) => {
    const previous = source;
    source = next;
    if (next === "none") {
      emitter.on = false;
      return;
    }
    if (next === "pointer") {
      script.on = false;
      if (previous === "none" || !emitter.on) {
        emitter.x = pointer.x;
        emitter.y = pointer.y;
        emitter.vx = 0;
        emitter.vy = 0;
      }
      emitter.on = true;
      return;
    }
    if (next === "script") {
      emitter.x = script.ax;
      emitter.y = script.ay;
      emitter.vx = 0;
      emitter.vy = 0;
      emitter.on = true;
      return;
    }
    ghost.clock = 0;
    ghost.ox = 0;
    ghost.oy = 0;
    const home = ghostAt(0);
    const startX = emitter.on ? emitter.x : -40;
    const startY = emitter.on ? emitter.y : home.y;
    ghost.ox = startX - home.x;
    ghost.oy = startY - home.y;
    ghost.nextPuff = 3.4 + random() * 1.4;
    if (!emitter.on) {
      emitter.x = startX;
      emitter.y = startY;
      emitter.vx = 0;
      emitter.vy = 0;
    }
    emitter.on = true;
  };

  const target = (time: number) => {
    if (source === "pointer") return { x: pointer.x, y: pointer.y };
    if (source === "script") return scriptAt(time);
    if (source === "ghost") return ghostAt(ghost.clock);
    return null;
  };

  const aimFrom = (x: number, y: number) => {
    const speed = Math.hypot(emitter.vx, emitter.vy);
    let dx = speed > 90 ? emitter.vx / speed : 0;
    let dy = speed > 90 ? emitter.vy / speed : -1;
    if ((x < width * 0.22 && dx < 0) || (x > width * 0.78 && dx > 0)) dx *= -0.6;
    if ((y < height * 0.22 && dy < 0) || (y > height * 0.78 && dy > 0)) dy *= -0.6;
    return Math.atan2(dy, dx);
  };

  const queuePuff = (x: number, y: number, angle: number) => {
    const s = S();
    if (!s.puff || s.disabled || s.reduced) return;
    if (queue.length > 3) queue.shift();
    queue.push({ x, y, angle, age: 0 });
  };

  const pass = (shader: THREE.ShaderMaterial, output: THREE.WebGLRenderTarget) => {
    passMesh.material = shader;
    renderer.setRenderTarget(output);
    renderer.render(passScene, camera);
  };

  const simulate = (dt: number, x0: number, y0: number, gate: number, puff: Puff | null) => {
    const s = S();
    const force = clamp(finite(s.force, 1), 0, 3);
    const speed = Math.hypot(emitter.vx, emitter.vy);
    const scale = Math.min(force, (2600 / Math.max(speed, 1)) * force) * 0.3;
    const splat = splatMaterial.uniforms;
    splat.uVelocity.value = velocity.read.texture;
    (splat.uSegment.value as THREE.Vector4).set(x0, height - y0, emitter.x, height - emitter.y);
    (splat.uTarget.value as THREE.Vector2).set(emitter.vx * scale, -emitter.vy * scale);
    splat.uRadius.value = Math.max(4, finite(s.radius, 80));
    splat.uMix.value = force > 0 ? gate * (1 - Math.exp(-dt * 28)) : 0;
    splat.uWake.value = gate;
    if (puff) {
      const strength = 1500 * clamp(finite(s.puffForce, 1), 0, 4);
      const pulse = 2 * Math.min(1, dt / PUFF_TIME) * Math.max(0, 1 - puff.age / PUFF_TIME);
      (splat.uPuff.value as THREE.Vector4).set(puff.x, height - puff.y, 80 * clamp(finite(s.puffSize, 1), 0.2, 4), pulse);
      (splat.uPuffVelocity.value as THREE.Vector2).set(Math.cos(puff.angle) * strength, -Math.sin(puff.angle) * strength);
    } else {
      (splat.uPuff.value as THREE.Vector4).set(0, 0, 1, 0);
    }
    pass(splatMaterial, velocity.write);
    swap(velocity);
    curlMaterial.uniforms.uVelocity.value = velocity.read.texture;
    pass(curlMaterial, curlTarget);
    vorticityMaterial.uniforms.uVelocity.value = velocity.read.texture;
    vorticityMaterial.uniforms.uStrength.value = 30 * clamp(finite(s.swirl, 0.5), 0, 4);
    vorticityMaterial.uniforms.uTurbulence.value = 260 * clamp(finite(s.turbulence, 0.6), 0, 5);
    pass(vorticityMaterial, velocity.write);
    swap(velocity);
    divergenceMaterial.uniforms.uVelocity.value = velocity.read.texture;
    pass(divergenceMaterial, divergenceTarget);
    scaleMaterial.uniforms.uSource.value = pressure.read.texture;
    pass(scaleMaterial, pressure.write);
    swap(pressure);
    const iterations = s.quality < 0.75 ? 14 : 22;
    for (let i = 0; i < iterations; i++) {
      pressureMaterial.uniforms.uPressure.value = pressure.read.texture;
      pass(pressureMaterial, pressure.write);
      swap(pressure);
    }
    gradientMaterial.uniforms.uPressure.value = pressure.read.texture;
    gradientMaterial.uniforms.uVelocity.value = velocity.read.texture;
    pass(gradientMaterial, velocity.write);
    swap(velocity);
    const momentum = clamp(finite(s.momentum, 1), 0.1, 5);
    advectMaterial.uniforms.uVelocity.value = velocity.read.texture;
    advectMaterial.uniforms.uDissipation.value = 1.3 / momentum;
    advectMaterial.uniforms.uSettle.value = 0.7 / momentum;
    pass(advectMaterial, velocity.write);
    swap(velocity);
  };

  const paint = (dt: number, x0: number, y0: number, gate: number, puff: Puff | null) => {
    const s = S();
    const life = clamp(finite(s.life, 2.4), 0.2, 12);
    const u = dyeMaterial.uniforms;
    u.uDye.value = dye.read.texture;
    u.uVelocity.value = velocity.read.texture;
    u.uDecay.value = 1 / life;
    u.uCool.value = 2.5 / life;
    (u.uSegment.value as THREE.Vector4).set(x0, height - y0, emitter.x, height - emitter.y);
    u.uSpread.value = Math.max(2, finite(s.spread, 64));
    const speed = Math.hypot(emitter.vx, emitter.vy);
    if (speed > 1) (u.uDir.value as THREE.Vector2).set(emitter.vx / speed, -emitter.vy / speed);
    arc = (arc + Math.hypot(emitter.x - x0, emitter.y - y0)) % 20000;
    u.uArc.value = arc;
    u.uGrain.value = clamp(finite(s.grain, 0.7), 0, 1);
    u.uTone.value = 0.5 - 0.5 * Math.cos(arc / Math.max(40, finite(s.cycle, 900)) * Math.PI);
    u.uPaint.value = gate;
    if (puff) (u.uPuff.value as THREE.Vector4).set(puff.x, height - puff.y, 44 * clamp(finite(s.puffSize, 1), 0.2, 4), Math.max(0, 1 - puff.age / PUFF_TIME));
    else (u.uPuff.value as THREE.Vector4).set(0, 0, 1, 0);
    pass(dyeMaterial, dye.write);
    swap(dye);
  };

  const advance = () => {
    const s = S();
    const u = particleMaterial.uniforms;
    u.uState.value = particles.read.texture;
    u.uVelocity.value = velocity.read.texture;
    u.uDye.value = dye.read.texture;
    u.uDrift.value = 6 * clamp(finite(s.drift, 1), 0, 6);
    u.uLifespan.value = 2.1;
    pass(particleMaterial, particles.write);
    swap(particles);
  };

  const draw = () => {
    const s = S();
    renderer.setRenderTarget(null);
    renderer.clear();
    const u = pointMaterial.uniforms;
    u.uState.value = particles.read.texture;
    u.uDye.value = dye.read.texture;
    u.uSize.value = clamp(finite(s.dotSize, 2.4), 0.5, 12) * ratio;
    u.uVariance.value = clamp(finite(s.sizeVariance, 0.4), 0, 1.6);
    u.uSoftness.value = clamp(finite(s.softness, 0.16), 0.01, 1);
    u.uHighlight.value = clamp(finite(s.highlight, 0.3), 0, 1);
    u.uInk.value = s.blend === "ink" ? 1 : 0;
    u.uOpacity.value = clamp(finite(s.opacity, 1), 0, 1);
    u.uRound.value = s.shape === "square" ? 0 : 1;
    const echo = clamp(finite(s.echo, 0.45), 0, 1);
    if (echo > 0) {
      const offset = finite(s.echoOffset, 1.5);
      (u.uOffset.value as THREE.Vector2).set((-offset * 2) / width, (-offset * 2) / height);
      u.uEcho.value = echo;
      renderer.render(pointScene, camera);
    }
    (u.uOffset.value as THREE.Vector2).set(0, 0);
    u.uEcho.value = 0;
    renderer.render(pointScene, camera);
    painted = true;
  };

  const step = (dt: number, time: number) => {
    const s = S();
    const aim = target(time);
    const x0 = emitter.x;
    const y0 = emitter.y;
    let gate = 0;
    if (aim && emitter.on) {
      const follow = source === "pointer" ? 1 : 1 - Math.exp(-dt * 26);
      emitter.x += (aim.x - emitter.x) * follow;
      emitter.y += (aim.y - emitter.y) * follow;
      const blend = 1 - Math.exp(-dt / 0.05);
      emitter.vx += ((emitter.x - x0) / dt - emitter.vx) * blend;
      emitter.vy += ((emitter.y - y0) / dt - emitter.vy) * blend;
      gate = clamp((Math.hypot(emitter.vx, emitter.vy) - 10) / 60, 0, 1);
    }
    if (!active && queue.length > 0) active = queue.shift() ?? null;
    const puff = active;
    if (active) {
      active.age += dt;
      if (active.age >= PUFF_TIME) active = null;
    }
    const life = clamp(finite(s.life, 2.4), 0.2, 12);
    if (gate > 0 || puff) {
      liveUntil = Math.max(liveUntil, time + life * 1.15 + 0.3);
      fluidUntil = liveUntil;
    }
    if (time >= liveUntil && time >= fluidUntil) return false;
    const windSpeed = finite(s.wind, 0) * 40;
    const windDir = (finite(s.windAngle, -90) * Math.PI) / 180;
    wind.set(Math.cos(windDir) * windSpeed, -Math.sin(windDir) * windSpeed);
    timeUniform.value = time % 4096;
    simulate(dt, x0, y0, gate, puff);
    paint(dt, x0, y0, gate, puff);
    advance();
    draw();
    return true;
  };

  const startScript = (time: number) => {
    script.on = true;
    script.t0 = time;
    script.duration = 1.9;
    script.ax = -40;
    script.ay = height * 0.7;
    script.bx = width * 0.3;
    script.by = height * 0.08;
    script.cx = width * 0.56;
    script.cy = height * 0.96;
    script.ex = width * 0.8;
    script.ey = height * 0.4;
  };

  const schedule = () => {
    if (destroyed || !visible || raf) return;
    raf = view.requestAnimationFrame(frame);
  };

  function frame(stamp: number) {
    raf = 0;
    if (destroyed) return;
    const s = S();
    const dt = last ? clamp((stamp - last) / 1000, 1 / 240, 1 / 24) : 1 / 60;
    last = stamp;
    const time = now();
    const next = decide(time);
    if (next !== source) switchSource(next);
    if (source === "ghost") {
      ghost.clock += dt;
      if (s.puff && ghost.clock >= ghost.nextPuff) {
        ghost.nextPuff = ghost.clock + 4.6 + random() * 1.8;
        queuePuff(emitter.x, emitter.y, aimFrom(emitter.x, emitter.y));
      }
    }
    dtUniform.value = dt;
    const drawn = step(dt, time);
    if (source === "script" && time - script.t0 >= script.duration) {
      script.on = false;
      queuePuff(emitter.x, emitter.y, aimFrom(emitter.x, emitter.y));
    }
    if (!drawn && painted) {
      clearFields();
      clearCanvas();
    }
    if (source !== "none" || drawn || queue.length > 0 || active) {
      schedule();
      return;
    }
    last = 0;
    const resumeAt = pointer.leftAt + Math.max(0, finite(s.idleDelay, 1.5));
    if (s.autoplay && !s.reduced && !s.disabled && seenOnce && pointer.seen && !pointer.inside && resumeAt > time) {
      if (timer) view.clearTimeout(timer);
      timer = view.setTimeout(() => {
        timer = 0;
        schedule();
      }, (resumeAt - time) * 1000 + 20);
    }
  }

  const locate = (clientX: number, clientY: number) => {
    const rect = root.getBoundingClientRect();
    pointer.x = clientX - rect.left;
    pointer.y = clientY - rect.top;
  };

  const onMove = (event: PointerEvent) => {
    if (event.pointerType === "touch" || !followable()) return;
    locate(event.clientX, event.clientY);
    pointer.inside = true;
    pointer.seen = true;
    schedule();
  };

  const onLeave = (event: PointerEvent) => {
    if (event.pointerType === "touch" || !pointer.inside) return;
    pointer.inside = false;
    pointer.leftAt = now();
    schedule();
  };

  const onDown = (event: PointerEvent) => {
    const s = S();
    if (!s.puff || s.disabled || s.reduced || !s.interactive) return;
    if (event.pointerType === "touch") {
      touch.x = event.clientX;
      touch.y = event.clientY;
      touch.at = now();
      touch.live = true;
      return;
    }
    if (!followable() || event.button !== 0) return;
    locate(event.clientX, event.clientY);
    queuePuff(pointer.x, pointer.y, aimFrom(pointer.x, pointer.y));
    schedule();
  };

  const onUp = (event: PointerEvent) => {
    if (event.pointerType !== "touch" || !touch.live) return;
    touch.live = false;
    if (Math.hypot(event.clientX - touch.x, event.clientY - touch.y) > 10 || now() - touch.at > 0.35) return;
    const rect = root.getBoundingClientRect();
    const tx = event.clientX - rect.left;
    const ty = event.clientY - rect.top;
    queuePuff(tx, ty, ty < height * 0.22 ? Math.PI / 2 : -Math.PI / 2);
    schedule();
  };

  const onBlur = () => {
    if (pointer.inside) {
      pointer.inside = false;
      pointer.leftAt = now();
    }
    touch.live = false;
    schedule();
  };

  const onResize = () => {
    layout();
    schedule();
  };

  root.addEventListener("pointermove", onMove, { passive: true });
  root.addEventListener("pointerover", onMove, { passive: true });
  root.addEventListener("pointerleave", onLeave);
  root.addEventListener("pointercancel", onLeave);
  root.addEventListener("pointerdown", onDown, { passive: true });
  view.addEventListener("pointerup", onUp, { passive: true });
  view.addEventListener("blur", onBlur);
  fine.addEventListener("change", onBlur);
  const resizer = new ResizeObserver(onResize);
  resizer.observe(root);
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) {
      last = 0;
      layout();
      if (!seenOnce) {
        seenOnce = true;
        const s = S();
        if (s.intro && !s.autoplay && !s.reduced && !s.disabled) startScript(now());
      }
      schedule();
    } else if (raf) {
      view.cancelAnimationFrame(raf);
      raf = 0;
    }
  });
  observer.observe(root);

  layout();
  colours();

  return {
    sync: () => {
      colours();
      layout();
      schedule();
    },
    puff: (x?: number, y?: number, angle?: number) => {
      const px = typeof x === "number" && Number.isFinite(x) ? x : emitter.on ? emitter.x : width / 2;
      const py = typeof y === "number" && Number.isFinite(y) ? y : emitter.on ? emitter.y : height / 2;
      const a = typeof angle === "number" && Number.isFinite(angle) ? (angle * Math.PI) / 180 : aimFrom(px, py);
      queuePuff(px, py, a);
      schedule();
    },
    clear: () => {
      queue.length = 0;
      active = null;
      liveUntil = 0;
      fluidUntil = 0;
      clearFields();
      clearCanvas();
      schedule();
    },
    destroy: () => {
      destroyed = true;
      if (raf) view.cancelAnimationFrame(raf);
      if (timer) view.clearTimeout(timer);
      resizer.disconnect();
      observer.disconnect();
      root.removeEventListener("pointermove", onMove);
      root.removeEventListener("pointerover", onMove);
      root.removeEventListener("pointerleave", onLeave);
      root.removeEventListener("pointercancel", onLeave);
      root.removeEventListener("pointerdown", onDown);
      view.removeEventListener("pointerup", onUp);
      view.removeEventListener("blur", onBlur);
      fine.removeEventListener("change", onBlur);
      for (const shader of [splatMaterial, curlMaterial, vorticityMaterial, divergenceMaterial, scaleMaterial, pressureMaterial, gradientMaterial, advectMaterial, dyeMaterial, particleMaterial, pointMaterial]) shader.dispose();
      for (const t of [velocity.read, velocity.write, pressure.read, pressure.write, dye.read, dye.write, divergenceTarget, curlTarget, particles.read, particles.write]) t.dispose();
      quad.dispose();
      pointGeometry.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      canvas.remove();
    },
  };
};

export const StardustCursor = forwardRef<StardustCursorHandle, StardustCursorProps>(function StardustCursor(
  {
    colors = ["#FF9FFC", "#8B5CF6"],
    blend = "light",
    shape = "round",
    dotSize = 2.4,
    sizeVariance = 0.4,
    density = 1.4,
    spread = 64,
    grain = 0.7,
    cycle = 900,
    life = 2.4,
    softness = 0.16,
    highlight = 0.3,
    echo = 0.45,
    echoOffset = 1.5,
    force = 1,
    radius = 80,
    swirl = 0.5,
    turbulence = 0.6,
    momentum = 1,
    drift = 1,
    wind = 0,
    windAngle = -90,
    opacity = 1,
    puff = true,
    puffSize = 1,
    puffForce = 1,
    maxParticles = 160000,
    autoplay = false,
    autoplaySpeed = 1,
    idleDelay = 1.5,
    intro = true,
    interactive = true,
    disabled = false,
    quality = 1,
    className,
    style,
    children,
  },
  ref,
) {
  const rootRef = useRef<HTMLDivElement>(null);
  const controllerRef = useRef<Controller | null>(null);
  const reduced = useSyncExternalStore(subscribeToMotion, readMotion, () => false);

  const settings: Settings = {
    colors,
    blend,
    shape,
    dotSize,
    sizeVariance,
    density,
    spread,
    grain,
    cycle,
    life,
    softness,
    highlight,
    echo,
    echoOffset,
    force,
    radius,
    swirl,
    turbulence,
    momentum,
    drift,
    wind,
    windAngle,
    opacity,
    puff,
    puffSize,
    puffForce,
    maxParticles,
    autoplay,
    autoplaySpeed,
    idleDelay,
    intro,
    interactive,
    disabled,
    quality,
    reduced,
  };
  const settingsRef = useRef(settings);

  useEffect(() => {
    settingsRef.current = settings;
    controllerRef.current?.sync();
  });

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const controller = createStardust(root, settingsRef);
    controllerRef.current = controller;
    return () => {
      controller?.destroy();
      controllerRef.current = null;
    };
  }, []);

  useImperativeHandle(
    ref,
    () => ({
      puff: (x?: number, y?: number, angle?: number) => controllerRef.current?.puff(x, y, angle),
      clear: () => controllerRef.current?.clear(),
    }),
    [],
  );

  return (
    <div
      ref={rootRef}
      className={cn("relative isolate h-full min-h-[240px] w-full overflow-hidden", className)}
      style={style}
    >
      {children && <div className="relative z-10 h-full w-full">{children}</div>}
    </div>
  );
});

StardustCursor.displayName = "StardustCursor";

export default StardustCursor;
