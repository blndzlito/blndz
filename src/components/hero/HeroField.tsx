"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * The hero's 3D scene: a field of ~48k strands whose length fades from long
 * (far) to skin (near), the way a fade haircut does. The pointer acts as the
 * clippers: it cuts a path that glows red at the edge and slowly grows back.
 *
 * All strands are one instanced draw call. Length, sway and colour are
 * computed in the vertex shader; only the per-strand "cut" amount is updated
 * on the CPU each frame.
 */

const FIELD_W = 28;
const Z_FAR = -9;
const Z_NEAR = 3.4;
const DEPTH = Z_NEAR - Z_FAR;

const VERT = /* glsl */ `
  attribute vec2 aOffset;
  attribute float aSeed;
  attribute float aCut;

  uniform float uTime;
  uniform float uGrow;
  uniform float uSweep;
  uniform float uZFar;
  uniform float uDepth;

  varying float vT;
  varying float vCut;
  varying float vNear;
  varying float vSeed;
  varying float vBand;

  void main() {
    float t = position.y + 0.5;
    float near = clamp((aOffset.y - uZFar) / uDepth, 0.0, 1.0);

    // The fade: long at the back, down to skin at the front.
    float fade = pow(1.0 - near, 1.55);
    float swell = sin(aOffset.x * 0.42 + uTime * 0.28) * cos(aOffset.y * 0.55 - uTime * 0.19) * 0.5 + 0.5;
    float h = mix(0.012, 1.45, fade) * (0.68 + 0.32 * swell + 0.26 * (aSeed - 0.5));

    // A slow light pass across the field.
    float band = exp(-pow((aOffset.x - uSweep) / 0.7, 2.0));
    h *= 1.0 + band * 0.1;

    // Clippers.
    h *= 1.0 - 0.96 * aCut;

    // Intro: strands grow in, back rows first.
    h *= smoothstep(0.0, 1.0, clamp(uGrow * 1.6 - near * 0.6, 0.0, 1.0));

    float sway = (sin(uTime * 0.8 + aOffset.x * 0.7 + aOffset.y * 0.5) * 0.075
                + sin(uTime * 1.9 + aSeed * 6.2832) * 0.02) * h;

    float width = 0.021 * mix(1.8, 1.0, near) * (1.0 - 0.55 * t);
    vec3 p = vec3(
      aOffset.x + position.x * width + sway * t * t,
      t * h,
      aOffset.y + sway * 0.5 * t * t
    );

    vT = t;
    vCut = aCut;
    vNear = near;
    vSeed = aSeed;
    vBand = band;

    gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
  }
`;

const FRAG = /* glsl */ `
  precision highp float;

  uniform vec3 uRed;

  varying float vT;
  varying float vCut;
  varying float vNear;
  varying float vSeed;
  varying float vBand;

  void main() {
    float g = pow(vT, 1.45);

    vec3 tip = mix(vec3(0.40, 0.40, 0.43), vec3(0.96, 0.95, 0.92), vSeed * vSeed);
    vec3 col = mix(vec3(0.012), tip, g);

    // Far rows read as a dark silhouette, near rows as lit stubble.
    col *= mix(0.3, 1.0, smoothstep(0.0, 0.75, vNear));

    // Fresh cut edges run hot.
    float edge = smoothstep(0.03, 0.32, vCut) * (1.0 - smoothstep(0.5, 1.0, vCut));
    col = mix(col, uRed * (0.22 + 1.05 * g), edge * 0.9);

    // Light pass.
    col += uRed * vBand * g * 0.85;

    gl_FragColor = vec4(col, 1.0);
  }
`;

export default function HeroField({ onReady }: { onReady?: () => void }) {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const compact = window.innerWidth < 768;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        // Phones already render above 1x, where smoothing costs more than it shows.
        antialias: !compact,
        alpha: true,
        // Without a real graphics chip the browser would draw every strand on
        // the CPU and freeze the page, so skip the field on those devices.
        failIfMajorPerformanceCaveat: true,
      });
    } catch {
      // No usable WebGL: the hero still works as type on black.
      onReady?.();
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, compact ? 1.5 : 2));
    renderer.setClearColor(0x000000, 0);
    const canvas = renderer.domElement;
    canvas.style.cssText = "display:block;width:100%;height:100%";
    host.appendChild(canvas);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 60);
    const camHome = new THREE.Vector3(0, 1.95, 7.6);
    const lookAt = new THREE.Vector3(0, 0.62, -2);
    camera.position.copy(camHome);
    camera.lookAt(lookAt);

    // ---- strands -------------------------------------------------------
    const NX = compact ? 170 : 320;
    const NZ = compact ? 96 : 150;
    const count = NX * NZ;
    const cellX = FIELD_W / NX;
    const cellZ = DEPTH / NZ;

    const blade = new THREE.PlaneGeometry(1, 1, 1, 3);
    const geo = new THREE.InstancedBufferGeometry();
    geo.index = blade.index;
    geo.setAttribute("position", blade.getAttribute("position"));

    const offsets = new Float32Array(count * 2);
    const seeds = new Float32Array(count);
    const cuts = new Float32Array(count);
    // Rows are laid out far to near, so later instances draw over earlier ones.
    for (let iz = 0; iz < NZ; iz++) {
      for (let ix = 0; ix < NX; ix++) {
        const i = iz * NX + ix;
        offsets[i * 2] =
          -FIELD_W / 2 + (ix + 0.5) * cellX + (Math.random() - 0.5) * cellX * 0.9;
        offsets[i * 2 + 1] =
          Z_FAR + (iz + 0.5) * cellZ + (Math.random() - 0.5) * cellZ * 0.9;
        seeds[i] = Math.random();
      }
    }
    geo.setAttribute("aOffset", new THREE.InstancedBufferAttribute(offsets, 2));
    geo.setAttribute("aSeed", new THREE.InstancedBufferAttribute(seeds, 1));
    const cutAttr = new THREE.InstancedBufferAttribute(cuts, 1);
    cutAttr.setUsage(THREE.DynamicDrawUsage);
    geo.setAttribute("aCut", cutAttr);
    geo.instanceCount = count;

    const uniforms = {
      uTime: { value: 0 },
      uGrow: { value: reduced ? 1 : 0 },
      uSweep: { value: -FIELD_W },
      uZFar: { value: Z_FAR },
      uDepth: { value: DEPTH },
      uRed: { value: new THREE.Color(0.89, 0.07, 0.12) },
    };
    const material = new THREE.ShaderMaterial({
      vertexShader: VERT,
      fragmentShader: FRAG,
      uniforms,
      side: THREE.DoubleSide,
    });
    const mesh = new THREE.Mesh(geo, material);
    mesh.frustumCulled = false;
    scene.add(mesh);

    // ---- clippers ------------------------------------------------------
    let anyCut = false;
    function cutAt(x: number, z: number, radius: number, strength: number) {
      const cx = (x + FIELD_W / 2) / cellX;
      const cz = (z - Z_FAR) / cellZ;
      const rx = radius / cellX;
      const rz = radius / cellZ;
      const x0 = Math.max(0, Math.floor(cx - rx));
      const x1 = Math.min(NX - 1, Math.ceil(cx + rx));
      const z0 = Math.max(0, Math.floor(cz - rz));
      const z1 = Math.min(NZ - 1, Math.ceil(cz + rz));
      for (let iz = z0; iz <= z1; iz++) {
        for (let ix = x0; ix <= x1; ix++) {
          const dx = (ix + 0.5 - cx) / rx;
          const dz = (iz + 0.5 - cz) / rz;
          const d = dx * dx + dz * dz;
          if (d >= 1) continue;
          const v = (1 - d) * (1 - d) * strength;
          const i = iz * NX + ix;
          if (v > cuts[i]) cuts[i] = v;
        }
      }
      anyCut = true;
    }

    const raycaster = new THREE.Raycaster();
    const plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -0.3);
    const ndc = new THREE.Vector2();
    const hit = new THREE.Vector3();
    const last = new THREE.Vector3();
    let hasLast = false;
    const pointer = { x: 0, y: 0 };

    function onPointerMove(e: PointerEvent) {
      const rect = host!.getBoundingClientRect();
      if (e.clientY < rect.top || e.clientY > rect.bottom) {
        hasLast = false;
        return;
      }
      ndc.set(
        ((e.clientX - rect.left) / rect.width) * 2 - 1,
        -((e.clientY - rect.top) / rect.height) * 2 + 1,
      );
      pointer.x = ndc.x;
      pointer.y = ndc.y;
      raycaster.setFromCamera(ndc, camera);
      if (!raycaster.ray.intersectPlane(plane, hit)) {
        hasLast = false;
        return;
      }
      // Stamp along the segment so a fast swipe still leaves a clean line.
      if (hasLast) {
        const dist = hit.distanceTo(last);
        const steps = Math.min(24, Math.max(1, Math.ceil(dist / 0.18)));
        for (let s = 1; s <= steps; s++) {
          const k = s / steps;
          cutAt(
            last.x + (hit.x - last.x) * k,
            last.z + (hit.z - last.z) * k,
            0.62,
            1,
          );
        }
      } else {
        cutAt(hit.x, hit.z, 0.62, 1);
      }
      last.copy(hit);
      hasLast = true;
    }
    function onPointerLeave() {
      hasLast = false;
    }

    // ---- sizing --------------------------------------------------------
    function resize() {
      const w = host!.clientWidth;
      const h = host!.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      // Keep the composition on tall phones: pull back as the frame narrows.
      camHome.z = 7.6 + Math.max(0, 1.2 - camera.aspect) * 3.2;
      camera.updateProjectionMatrix();
      if (reduced) renderOnce();
    }

    // ---- loop ----------------------------------------------------------
    const clock = new THREE.Clock();
    let raf = 0;
    let running = false;
    let visible = true;
    let ready = false;

    function renderOnce() {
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
      const dt = Math.min(clock.getDelta(), 0.5);
      const t = (uniforms.uTime.value += dt);

      uniforms.uGrow.value = Math.min(1, uniforms.uGrow.value + dt / 2.4);
      // Light pass: crosses the field, rests, repeats.
      uniforms.uSweep.value = ((t * 2.1) % (FIELD_W + 14)) - FIELD_W / 2 - 3;

      // An idle pass of the clippers so the field is alive before any input.
      cutAt(
        Math.sin(t * 0.21) * 8.5,
        -2.4 + Math.sin(t * 0.33 + 1.3) * 2.6,
        0.5,
        0.9,
      );

      if (anyCut) {
        let remaining = false;
        const regrow = dt * 0.2;
        for (let i = 0; i < count; i++) {
          const c = cuts[i];
          if (c > 0) {
            cuts[i] = c > regrow ? c - regrow : 0;
            remaining = true;
          }
        }
        anyCut = remaining;
        cutAttr.needsUpdate = true;
      }

      // Slight parallax toward the pointer.
      camera.position.x += (camHome.x + pointer.x * 0.55 - camera.position.x) * 0.04;
      camera.position.y += (camHome.y + pointer.y * 0.18 - camera.position.y) * 0.04;
      camera.position.z = camHome.z;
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
    if (!reduced) {
      window.addEventListener("pointermove", onPointerMove, { passive: true });
      document.documentElement.addEventListener("pointerleave", onPointerLeave);
    }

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
      document.documentElement.removeEventListener("pointerleave", onPointerLeave);
      geo.dispose();
      blade.dispose();
      material.dispose();
      renderer.dispose();
      canvas.remove();
    };
  }, [onReady]);

  return <div ref={hostRef} aria-hidden="true" className="absolute inset-0" />;
}
