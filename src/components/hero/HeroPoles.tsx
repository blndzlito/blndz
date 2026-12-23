"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";

/**
 * The hero's 3D scene: two rows of barber poles standing in the dark. Each pole
 * is a lit glass tube with the red, white and black spiral turning inside,
 * chrome caps and a globe lamp on top. The poles rise into place on load, and
 * the one nearest the pointer spins faster and burns brighter; with no pointer
 * (phones), a slow wave travels along the row instead.
 *
 * Every pole is five small meshes sharing three shaders, so the whole scene is
 * light enough for a phone.
 */

// Pole anatomy, bottom to top (scene units).
const TUBE_R = 0.33;
const TUBE_Y0 = 0.62;
const TUBE_H = 2.6;
const TUBE_Y1 = TUBE_Y0 + TUBE_H;
const GLOBE_R = 0.3;
const GLOBE_Y = TUBE_Y1 + 0.3 + GLOBE_R;

// Rows from front to back: depth, brightness and sideways shift (in spacings).
const ROWS = [
  { z: 0, dim: 1, shift: 0 },
  { z: -4.4, dim: 0.3, shift: 0.5 },
];

const VERT = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vN;

  void main() {
    vUv = uv;
    vN = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

// The striped tube: a helix of red and black on white, lit from inside,
// behind glass that catches two thin highlights.
const TUBE_FRAG = /* glsl */ `
  precision highp float;

  uniform float uSpin;
  uniform float uGlow;
  uniform float uDim;
  uniform vec3 uRed;
  uniform vec3 uBone;
  uniform vec3 uInk;

  varying vec2 vUv;
  varying vec3 vN;

  void main() {
    vec3 n = normalize(vN);
    float facing = clamp(n.z, 0.0, 1.0);

    // Two colour cycles around the tube, climbing as it turns.
    float a = (vUv.x + vUv.y * 1.2 - uSpin) * 2.0;
    float f = fract(a);
    float e = fwidth(a) * 1.3;
    float red = smoothstep(0.0, e, f) * (1.0 - smoothstep(0.25, 0.25 + e, f));
    float ink = smoothstep(0.5, 0.5 + e, f) * (1.0 - smoothstep(0.75, 0.75 + e, f));
    vec3 col = mix(uBone, uRed, red);
    col = mix(col, uInk, ink);

    // Lit from within: brightest facing us, falling off toward the edges
    // and under the collars.
    float ends = smoothstep(0.0, 0.06, vUv.y) * smoothstep(1.0, 0.94, vUv.y);
    col *= (0.34 + 0.66 * pow(facing, 0.75)) * mix(0.45, 1.0, ends) * uGlow;

    // Glass.
    float streak = smoothstep(0.04, 0.0, abs(n.x + 0.44)) * 0.8
                 + smoothstep(0.16, 0.0, abs(n.x + 0.3)) * 0.14
                 + smoothstep(0.025, 0.0, abs(n.x - 0.63)) * 0.3;
    col += vec3(1.0, 0.98, 0.95) * streak * ends;
    col += uRed * pow(1.0 - facing, 3.5) * 0.3;

    gl_FragColor = vec4(col * uDim, 1.0);
  }
`;

// Chrome without an environment map: the surface direction picks a tone from
// a made-up studio (dark floor, bright horizon, grey sky, one white strip
// light and one red one).
const CHROME_FRAG = /* glsl */ `
  precision highp float;

  uniform float uDim;
  uniform vec3 uRed;

  varying vec3 vN;

  void main() {
    vec3 n = normalize(vN);

    vec3 col = mix(vec3(0.012), vec3(0.1, 0.1, 0.11), smoothstep(-1.0, -0.06, n.y));
    float horizon = smoothstep(-0.05, 0.03, n.y) * (1.0 - smoothstep(0.03, 0.45, n.y));
    col = mix(col, vec3(0.9, 0.89, 0.87), horizon);
    col += vec3(0.2, 0.2, 0.22) * smoothstep(0.42, 1.0, n.y);

    col += vec3(1.0) * smoothstep(0.06, 0.0, abs(n.x + 0.46)) * 0.85;
    col += uRed * smoothstep(0.4, 0.0, abs(n.x - 0.74)) * 0.75;

    col *= 0.3 + 0.7 * pow(clamp(n.z, 0.0, 1.0), 0.6);

    gl_FragColor = vec4(col * uDim, 1.0);
  }
`;

// The globe lamp: frosted glass, dark until it flickers on.
const GLOBE_FRAG = /* glsl */ `
  precision highp float;

  uniform float uLight;
  uniform float uDim;

  varying vec3 vN;

  void main() {
    vec3 n = normalize(vN);
    float facing = clamp(n.z, 0.0, 1.0);

    vec3 lit = mix(vec3(1.0, 0.8, 0.76), vec3(1.0, 0.985, 0.95), pow(facing, 0.6));
    vec3 unlit = vec3(0.15, 0.15, 0.16) * (0.35 + 0.65 * facing);
    vec3 col = mix(unlit, lit, uLight);

    gl_FragColor = vec4(col * mix(1.0, uDim, 0.7), 1.0);
  }
`;

type Pole = {
  group: THREE.Group;
  x: number;
  /** 0 = front row. */
  row: number;
  tube: THREE.ShaderMaterial;
  globe: THREE.ShaderMaterial;
  halo: THREE.SpriteMaterial;
  aura: THREE.SpriteMaterial;
  /** Resting spin, turns per second. */
  base: number;
  speed: number;
  spin: number;
  /** Seconds into the intro before this pole starts to rise. */
  delay: number;
  seed: number;
};

/** A soft round glow, drawn once and shared by every lamp. */
function glowTexture() {
  const size = 128;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    g.addColorStop(0, "rgba(255,255,255,1)");
    g.addColorStop(0.25, "rgba(255,255,255,0.42)");
    g.addColorStop(0.6, "rgba(255,255,255,0.09)");
    g.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);
  }
  return new THREE.CanvasTexture(canvas);
}

/** Every chrome part of one pole, as a single mesh. */
function chromeGeometry() {
  const part = (rTop: number, rBottom: number, y0: number, y1: number, open = false) => {
    const g = new THREE.CylinderGeometry(rTop, rBottom, y1 - y0, 40, 1, open);
    g.translate(0, (y0 + y1) / 2, 0);
    return g;
  };
  const parts = [
    // Base.
    part(0.47, 0.5, 0, 0.3),
    part(0.38, 0.47, 0.3, 0.46),
    part(0.41, 0.41, 0.46, TUBE_Y0),
    // Cap.
    part(0.41, 0.41, TUBE_Y1, TUBE_Y1 + 0.12),
    part(0.2, 0.41, TUBE_Y1 + 0.12, TUBE_Y1 + 0.27),
    part(0.16, 0.16, TUBE_Y1 + 0.27, TUBE_Y1 + 0.34),
  ];
  const merged = mergeGeometries(parts);
  parts.forEach((g) => g.dispose());
  if (!merged) throw new Error("Could not build the pole");
  return merged;
}

export default function HeroPoles({ onReady }: { onReady?: () => void }) {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const compact = window.innerWidth < 768;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        // Without a real graphics chip the browser would draw the scene on
        // the CPU, so skip it on those devices.
        failIfMajorPerformanceCaveat: true,
      });
    } catch {
      // No usable WebGL: the hero still works as type on black.
      onReady?.();
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, compact ? 1.75 : 2));
    renderer.setClearColor(0x000000, 0);
    const canvas = renderer.domElement;
    canvas.style.cssText = "display:block;width:100%;height:100%";
    host.appendChild(canvas);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 80);
    const camHome = new THREE.Vector3(0, 2.75, 11.6);
    const lookAt = new THREE.Vector3(0, 3.32, 0);
    camera.position.copy(camHome);
    camera.lookAt(lookAt);

    // ---- shared pieces ---------------------------------------------------
    const tubeGeo = new THREE.CylinderGeometry(TUBE_R, TUBE_R, TUBE_H, 48, 1, true);
    tubeGeo.translate(0, TUBE_Y0 + TUBE_H / 2, 0);
    const chromeGeo = chromeGeometry();
    const globeGeo = new THREE.SphereGeometry(GLOBE_R, 32, 20);
    globeGeo.translate(0, GLOBE_Y, 0);
    const glow = glowTexture();

    const red = new THREE.Color(0.89, 0.07, 0.12);
    const bone = new THREE.Color(0.95, 0.94, 0.9);
    const ink = new THREE.Color(0.035, 0.035, 0.04);

    const tubeBase = new THREE.ShaderMaterial({
      vertexShader: VERT,
      fragmentShader: TUBE_FRAG,
      uniforms: {
        uSpin: { value: 0 },
        uGlow: { value: 1 },
        uDim: { value: 1 },
        uRed: { value: red },
        uBone: { value: bone },
        uInk: { value: ink },
      },
    });
    const globeBase = new THREE.ShaderMaterial({
      vertexShader: VERT,
      fragmentShader: GLOBE_FRAG,
      uniforms: { uLight: { value: reduced ? 1 : 0 }, uDim: { value: 1 } },
    });
    const made: THREE.Material[] = [tubeBase, globeBase];

    // ---- poles -----------------------------------------------------------
    // Phones stand the poles closer together so more than one is in frame.
    const spacing = compact ? 1.7 : 2.7;
    const reach = compact ? 5 : 15;
    const poles: Pole[] = [];

    ROWS.forEach((row, r) => {
      const chrome = new THREE.ShaderMaterial({
        vertexShader: VERT,
        fragmentShader: CHROME_FRAG,
        uniforms: { uDim: { value: row.dim }, uRed: { value: red } },
      });
      made.push(chrome);

      // Rows further back need more poles to fill the same frame.
      const half = Math.ceil((reach + Math.abs(row.z) * 0.6) / spacing);
      for (let k = -half; k <= half; k++) {
        const x = (k + row.shift) * spacing;
        const seed = Math.random();

        const tube = tubeBase.clone();
        tube.uniforms.uDim.value = row.dim;
        tube.uniforms.uSpin.value = seed;
        const globe = globeBase.clone();
        globe.uniforms.uDim.value = row.dim;
        const halo = new THREE.SpriteMaterial({
          map: glow,
          color: 0xfff1e6,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
          transparent: true,
          opacity: 0,
        });
        const aura = new THREE.SpriteMaterial({
          map: glow,
          color: 0xe3111f,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
          transparent: true,
          opacity: 0,
        });
        made.push(tube, globe, halo, aura);

        const group = new THREE.Group();
        group.position.set(x, reduced ? 0 : -6, row.z);
        group.add(new THREE.Mesh(tubeGeo, tube));
        group.add(new THREE.Mesh(chromeGeo, chrome));
        group.add(new THREE.Mesh(globeGeo, globe));

        const haloSprite = new THREE.Sprite(halo);
        haloSprite.position.set(0, GLOBE_Y, 0.1);
        haloSprite.scale.setScalar(2.3);
        group.add(haloSprite);

        // Red light the tube throws on the air around it.
        const auraSprite = new THREE.Sprite(aura);
        auraSprite.position.set(0, TUBE_Y0 + TUBE_H / 2, -0.5);
        auraSprite.scale.set(3.4, 5.6, 1);
        group.add(auraSprite);

        scene.add(group);
        poles.push({
          group,
          x,
          row: r,
          tube,
          globe,
          halo,
          aura,
          base: 0.1 + seed * 0.05,
          speed: 0.1,
          spin: seed,
          // The middle of the front row arrives first.
          delay: 0.15 + Math.abs(x) * 0.07 + r * 0.4,
          seed,
        });
      }
    });

    // ---- pointer ---------------------------------------------------------
    const pointer = { x: 0, y: 0, seen: -10 };
    function onPointerMove(e: PointerEvent) {
      if (e.pointerType === "touch") return;
      const rect = host!.getBoundingClientRect();
      if (e.clientY < rect.top || e.clientY > rect.bottom) return;
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      pointer.seen = clock.elapsedTime;
    }

    // ---- sizing ----------------------------------------------------------
    // Half the width of the front row that fits in the frame.
    let halfWidth = 5;
    function resize() {
      const w = host!.clientWidth;
      const h = host!.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      halfWidth = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camHome.z * camera.aspect;
      if (reduced) renderOnce();
    }

    // ---- loop ------------------------------------------------------------
    const clock = new THREE.Clock();
    let raf = 0;
    let running = false;
    let visible = true;
    let ready = false;
    let focusX = 0;
    let focusOn = 0;

    function pose(p: Pole, t: number, dt: number) {
      // Rise into place.
      const rise = THREE.MathUtils.clamp((t - p.delay) / 1.25, 0, 1);
      const eased = 1 - Math.pow(1 - rise, 4);
      p.group.position.y = -(1 - eased) * 6;

      // The lamp catches, flickers, holds.
      const since = t - p.delay - 1.0;
      let light = 0;
      if (since > 0) {
        light = since > 0.5 ? 1 : Math.sin(since * 46 + p.seed * 9) > -0.2 ? 0.85 : 0.12;
      }

      // Nearness to the pointer (or the idle wave), strongest in the front row.
      const d = (p.x - focusX) / 1.35;
      const near = Math.exp(-d * d) * focusOn * (p.row === 0 ? 1 : 0.45);

      p.speed += (p.base + near * 1.15 - p.speed) * Math.min(1, dt * 3.2);
      p.spin += p.speed * dt;

      const dim = ROWS[p.row].dim;
      p.tube.uniforms.uSpin.value = p.spin;
      p.tube.uniforms.uGlow.value = (0.2 + 0.8 * light) * (1 + near * 0.3);
      p.globe.uniforms.uLight.value = light;
      p.halo.opacity = light * (0.5 + near * 0.3) * (0.35 + 0.65 * dim);
      p.aura.opacity = light * (0.1 + near * 0.16) * dim;
    }

    function renderOnce() {
      poles.forEach((p) => pose(p, 99, 0));
      camera.position.copy(camHome);
      camera.lookAt(lookAt);
      renderer.render(scene, camera);
      if (!ready) {
        ready = true;
        onReady?.();
      }
    }

    function frame() {
      raf = requestAnimationFrame(frame);
      // Real elapsed time, so the intro still finishes on a slow or throttled tab.
      const dt = Math.min(clock.getDelta(), 0.1);
      const t = clock.elapsedTime;

      // Follow the pointer while it is moving; otherwise a wave walks the row.
      const active = t - pointer.seen < 2.5;
      const target = active
        ? pointer.x * halfWidth + camera.position.x
        : Math.sin(t * 0.42) * Math.min(halfWidth, 7) * 0.95;
      focusX += (target - focusX) * Math.min(1, dt * (active ? 9 : 2));
      focusOn += ((t > 2.2 ? 1 : 0) - focusOn) * Math.min(1, dt * 2);

      for (const p of poles) pose(p, t, dt);

      // Slight parallax toward the pointer.
      camera.position.x += (camHome.x + pointer.x * 0.7 - camera.position.x) * 0.04;
      camera.position.y += (camHome.y + pointer.y * 0.22 - camera.position.y) * 0.04;
      camera.lookAt(lookAt);

      renderer.render(scene, camera);
      if (!ready) {
        ready = true;
        onReady?.();
      }
    }

    function sync() {
      const should = visible && !document.hidden && !reduced;
      if (should && !running) {
        running = true;
        clock.getDelta();
        raf = requestAnimationFrame(frame);
      } else if (!should && running) {
        running = false;
        cancelAnimationFrame(raf);
      }
    }

    const ro = new ResizeObserver(resize);
    ro.observe(host);
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    io.observe(host);
    document.addEventListener("visibilitychange", sync);
    if (!reduced) window.addEventListener("pointermove", onPointerMove, { passive: true });

    resize();
    if (reduced) renderOnce();
    sync();

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", sync);
      window.removeEventListener("pointermove", onPointerMove);
      tubeGeo.dispose();
      chromeGeo.dispose();
      globeGeo.dispose();
      glow.dispose();
      made.forEach((m) => m.dispose());
      renderer.dispose();
      canvas.remove();
    };
  }, [onReady]);

  return <div ref={hostRef} aria-hidden="true" className="absolute inset-0" />;
}
