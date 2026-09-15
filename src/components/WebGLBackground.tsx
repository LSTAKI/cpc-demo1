import { useEffect, useRef } from "react";
import * as THREE from "three";
import { useLocation } from "@tanstack/react-router";

const N = 240; // Number of particles
const SEC_IDS = ["hero", "club", "mission", "vision", "learning", "culture", "activities", "events", "team", "mentors", "connect"];

// Camera coordinates mapping across scroll phases
const CAM = [
  { p: [0.0, 0.0, 22.0], t: [0.0, 0.0, 0.0], fov: 42 },   // State 0 (Hero)
  { p: [-8.0, 2.5, 14.0], t: [0.0, 0.0, 0.0], fov: 42 },  // State 1 (Club)
  { p: [0.0, 11.0, 12.0], t: [0.0, 0.0, -4.0], fov: 44 },  // State 2 (Mission)
  { p: [0.0, 1.2, 28.0], t: [0.0, 2.0, 0.0], fov: 48 },   // State 3 (Vision)
  { p: [4.0, 6.0, 16.0], t: [0.0, 0.0, -2.0], fov: 46 },  // State 4 (Learning)
  { p: [-4.0, -3.0, 14.0], t: [0.0, 0.0, 0.0], fov: 44 }, // State 5 (Culture)
  { p: [0.0, 0.0, 9.0], t: [0.0, 0.0, -14.0], fov: 52 },   // State 6 (Activities)
  { p: [9.0, -3.0, 15.0], t: [0.0, 0.0, 0.0], fov: 45 },   // State 7 (Events)
  { p: [-7.0, -6.0, 18.0], t: [0.0, 2.0, -2.0], fov: 46 }, // State 8 (Team)
  { p: [0.0, -12.0, 10.0], t: [0.0, 0.0, -5.0], fov: 48 }, // State 9 (Mentors)
  { p: [0.0, 0.0, 18.0], t: [0.0, 0.0, 0.0], fov: 42 }     // State 10 (Connect)
];

const LAYOUTS: Float32Array[] = [];

function generateLayouts() {
  if (LAYOUTS.length > 0) return;
  const layoutsCount = 9;

  for (let s = 0; s < layoutsCount; s++) {
    const arr = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) {
      let x = 0, y = 0, z = 0;

      if (s === 0) {
        // Shape 0: Spherical Cloud
        const u = Math.random(), v = Math.random();
        const theta = u * 2 * Math.PI, phi = Math.acos(2 * v - 1);
        const r = 12 + Math.random() * 6;
        x = r * Math.sin(phi) * Math.cos(theta);
        y = r * Math.sin(phi) * Math.sin(theta);
        z = r * Math.cos(phi);
      } else if (s === 1) {
        // Shape 1: Double Helix (vertical)
        const t = (i / N) * Math.PI * 2 * 3;
        const h = i % 2 === 0 ? 1 : -1;
        x = 5.5 * Math.cos(t) * h;
        z = 5.5 * Math.sin(t) * h;
        y = (i / N - 0.5) * 26;
      } else if (s === 2) {
        // Shape 2: Vector Wave Grid
        const cols = 16, rows = 15;
        const col = i % cols;
        const row = Math.floor(i / cols);
        x = (col - (cols - 1) / 2) * 2.2;
        z = (row - (rows - 1) / 2) * 2.2;
        y = Math.sin(x * 0.25) * Math.cos(z * 0.2) * 4.0;
      } else if (s === 3) {
        // Shape 3: Torus Ring
        const R_t = 13, r_t = 4;
        const theta = (i / N) * Math.PI * 2 * 6;
        const phi = (i / N) * Math.PI * 2;
        x = (R_t + r_t * Math.cos(theta)) * Math.cos(phi);
        y = (R_t + r_t * Math.cos(theta)) * Math.sin(phi);
        z = r_t * Math.sin(theta);
      } else if (s === 4) {
        // Shape 4: Orthogonal Matrix Box (6x5x8 = 240)
        const nx = 6, ny = 5, nz = 8;
        const ix = i % nx;
        const iy = Math.floor(i / nx) % ny;
        const iz = Math.floor(i / (nx * ny));
        x = (ix - (nx - 1) / 2) * 4.2;
        y = (iy - (ny - 1) / 2) * 4.2;
        z = (iz - (nz - 1) / 2) * 4.2;
      } else if (s === 5) {
        // Shape 5: Cylindrical Tunnel
        const t = (i / N) * Math.PI * 2 * 12;
        const z_c = (i / N - 0.5) * 36;
        x = 7.0 * Math.cos(t);
        y = 7.0 * Math.sin(t);
        z = z_c;
      } else if (s === 6) {
        // Shape 6: Ripple Plane
        const rings = 8;
        const ringIdx = Math.floor(i / (N / rings));
        const angle = ((i % (N / rings)) / (N / rings)) * Math.PI * 2;
        const r = (ringIdx + 1) * 2.2;
        x = r * Math.cos(angle);
        z = r * Math.sin(angle);
        y = Math.sin(r * 0.4) * 3.5;
      } else if (s === 7) {
        // Shape 7: Spiral Galaxy
        const arm = i % 2 === 0 ? 0 : Math.PI;
        const t = (i / N) * Math.PI * 6;
        const r = 1.5 + t * 2.5;
        x = r * Math.cos(t + arm);
        z = r * Math.sin(t + arm);
        y = (Math.random() - 0.5) * 2.0;
      } else {
        // Shape 8: Chaos Shell / Sphere Shell
        const u = Math.random(), v = Math.random();
        const theta = u * 2 * Math.PI, phi = Math.acos(2 * v - 1);
        const r = 15;
        x = r * Math.sin(phi) * Math.cos(theta);
        y = r * Math.sin(phi) * Math.sin(theta);
        z = r * Math.cos(phi);
      }

      arr[i * 3] = x;
      arr[i * 3 + 1] = y;
      arr[i * 3 + 2] = z;
    }
    LAYOUTS.push(arr);
  }
}

export function WebGLBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const location = useLocation();
  const isHomeRef = useRef(location.pathname === "/");

  useEffect(() => {
    isHomeRef.current = location.pathname === "/";
  }, [location.pathname]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // RIG object
    const RIG = { prog: 0, smooth: 0, mx: 0, my: 0, tmx: 0, tmy: 0, intro: 0 };
    const INTRO = { t0: performance.now() };

    let renderer: THREE.WebGLRenderer;
    let scene: THREE.Scene;
    let camera: THREE.PerspectiveCamera;
    let nodesGeo: THREE.BufferGeometry;
    let nodesMat: THREE.ShaderMaterial;
    let nodesPoints: THREE.Points;
    let linesGeo: THREE.BufferGeometry;
    let linesMat: THREE.LineBasicMaterial;
    let linesSegments: THREE.LineSegments;
    let clock = 0;
    let tPrev = performance.now();
    let running = true;
    let frameId = 0;
    let anchors: number[] = [];
    let maxScroll = 1;

    // 1. Setup layouts
    generateLayouts();

    // 2. Init GL
    renderer = new THREE.WebGLRenderer({
      canvas: canvas,
      antialias: true,
      alpha: true,
      powerPreference: "high-performance"
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.8));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);

    scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x060709, 0.02);

    camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.35, 180);
    scene.add(camera);

    // Create high-quality particle wisp texture procedurally
    const pSize = 64;
    const pCanvas = document.createElement("canvas");
    pCanvas.width = pCanvas.height = pSize;
    const px = pCanvas.getContext("2d");
    if (px) {
      const g = px.createRadialGradient(pSize / 2, pSize / 2, 0, pSize / 2, pSize / 2, pSize / 2);
      g.addColorStop(0, "rgba(224, 158, 82, 1)"); // Ember orange
      g.addColorStop(0.12, "rgba(240, 100, 40, 0.8)"); // glowing red-orange
      g.addColorStop(0.34, "rgba(224, 158, 82, 0.2)"); // faint warm outer glow
      g.addColorStop(1, "rgba(0, 0, 0, 0)");
      px.fillStyle = g;
      px.fillRect(0, 0, pSize, pSize);
    }
    const pointTex = new THREE.CanvasTexture(pCanvas);

    // Initial positions
    const initialPositions = new Float32Array(N * 3);
    initialPositions.set(LAYOUTS[0]!);

    // Nodes geometry
    nodesGeo = new THREE.BufferGeometry();
    const posAttr = new THREE.BufferAttribute(initialPositions, 3);
    nodesGeo.setAttribute("position", posAttr);

    // Custom attribute buffer for particle index / IDs (safe alternative to gl_VertexID)
    const ids = new Float32Array(N);
    for (let i = 0; i < N; i++) ids[i] = i;
    nodesGeo.setAttribute("a_id", new THREE.BufferAttribute(ids, 1));

    // Custom shader for dynamic scale pulsation
    nodesMat = new THREE.ShaderMaterial({
      uniforms: {
        uTex: { value: pointTex },
        uTime: { value: 0 },
        uPx: { value: window.innerHeight }
      },
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      vertexShader: `
        uniform float uTime;
        uniform float uPx;
        attribute float a_id;
        void main() {
          vec3 p = position;
          float seed = a_id;
          p.x += sin(uTime * 0.6 + seed) * 0.12;
          p.y += cos(uTime * 0.5 + seed * 1.3) * 0.12;
          p.z += sin(uTime * 0.4 + seed * 1.7) * 0.12;
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          float pulse = 1.0 + 0.25 * sin(uTime * 2.8 + seed * 12.0);
          gl_PointSize = uPx * 0.022 * pulse / max(-mv.z, 0.5);
          gl_Position = projectionMatrix * mv;
        }
      `,
      fragmentShader: `
        uniform sampler2D uTex;
        void main() {
          gl_FragColor = texture2D(uTex, gl_PointCoord);
        }
      `
    });

    nodesPoints = new THREE.Points(nodesGeo, nodesMat);
    scene.add(nodesPoints);

    // Connective line segments (Fixed Topology Graph)
    const lineIndices: number[] = [];
    for (let i = 0; i < N; i++) {
      lineIndices.push(i, (i + 1) % N);
      if (i % 2 === 0) lineIndices.push(i, (i + 3) % N);
      if (i % 5 === 0) lineIndices.push(i, (i + 7) % N);
    }

    linesGeo = new THREE.BufferGeometry();
    // Share the same position attribute!
    linesGeo.setAttribute("position", posAttr);
    linesGeo.setIndex(lineIndices);

    linesMat = new THREE.LineBasicMaterial({
      color: 0xe09e52, // Warm ember gold
      transparent: true,
      opacity: 0.08, // Subtle connectivity
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    linesSegments = new THREE.LineSegments(linesGeo, linesMat);
    scene.add(linesSegments);

    scene.add(new THREE.HemisphereLight(0xe09e52, 0x060709, 0.8));

    // Rig path configuration
    let curveP: THREE.CatmullRomCurve3;
    let curveT: THREE.CatmullRomCurve3;

    function buildRig() {
      curveP = new THREE.CatmullRomCurve3(
        CAM.map(c => new THREE.Vector3(c.p[0], c.p[1], c.p[2])),
        false,
        "catmullrom",
        0.45
      );
      curveT = new THREE.CatmullRomCurve3(
        CAM.map(c => new THREE.Vector3(c.t[0], c.t[1], c.t[2])),
        false,
        "catmullrom",
        0.45
      );
    }
    buildRig();

    // Scroll choreography measurements
    function measure() {
      if (!isHomeRef.current) return;
      maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const elements = SEC_IDS.map(id => document.getElementById(id));
      anchors = elements.map((el, i) => {
        if (i === 0) return 0;
        if (!el) return maxScroll;
        // Target middle of the section
        return Math.max(0, Math.min(el.offsetTop + el.offsetHeight * 0.5 - window.innerHeight * 0.5, maxScroll));
      });
      for (let i = 1; i < anchors.length; i++) {
        anchors[i] = Math.max(anchors[i]!, anchors[i - 1]! + 1);
      }
    }

    function progressFor(y: number) {
      if (anchors.length === 0 || y <= anchors[0]!) return 0;
      for (let i = 0; i < anchors.length - 1; i++) {
        if (y <= anchors[i + 1]!) {
          const a0 = anchors[i]!;
          const a1 = anchors[i + 1]!;
          return i + (y - a0) / (a1 - a0);
        }
      }
      return anchors.length - 1;
    }

    // Camera application
    const _p = new THREE.Vector3();
    const _t = new THREE.Vector3();

    function applyCamera() {
      const N_state = CAM.length - 1;
      const progress = Math.max(0, Math.min(RIG.smooth, N_state));
      const u = progress / N_state;

      curveP.getPoint(u, _p);
      curveT.getPoint(u, _t);

      // Intro dolly-in effect
      const io = 1.0 - RIG.intro;
      _p.z += io * 6.5;
      _p.y += io * 0.8;

      // Parallax using smooth cursor interaction
      const par = 1.0 - (RIG.smooth / N_state) * 0.45;
      _p.x += RIG.mx * 1.1 * par;
      _p.y += RIG.my * 0.8 * par;
      _t.x -= RIG.mx * 0.3 * par;
      _t.y -= RIG.my * 0.2 * par;

      camera.position.copy(_p);
      camera.lookAt(_t);

      const idx = Math.floor(progress);
      const f = progress - idx;
      const c0 = CAM[idx];
      const c1 = CAM[idx + 1] || c0;
      if (c0 && c1) {
        const fov = c0.fov + (c1.fov - c0.fov) * f;
        if (Math.abs(camera.fov - fov) > 1e-4) {
          camera.fov = fov;
          camera.updateProjectionMatrix();
        }
      }
    }

    // Position Morphing
    function updateMorph() {
      const progress = Math.max(0, Math.min(RIG.smooth, LAYOUTS.length - 1));
      const idx = Math.floor(progress);
      const frac = progress - idx;

      const curLayout = LAYOUTS[idx];
      const nextLayout = LAYOUTS[idx + 1] || curLayout;
      if (!curLayout || !nextLayout) return;

      const posAttr = nodesGeo.getAttribute("position") as THREE.BufferAttribute;
      if (posAttr) {
        const positions = posAttr.array as Float32Array;
        for (let i = 0; i < N * 3; i++) {
          positions[i] = curLayout[i]! + (nextLayout[i]! - curLayout[i]!) * frac;
        }
        posAttr.needsUpdate = true;
      }
    }

    function damp(current: number, target: number, lambda: number, dt: number) {
      return THREE.MathUtils.lerp(current, target, 1 - Math.exp(-lambda * dt));
    }

    function frame(now: number) {
      if (!running) return;
      const dt = Math.min((now - tPrev) / 1000, 0.05);
      tPrev = now;
      clock += dt;

      if (nodesMat && nodesMat.uniforms["uTime"]) {
        nodesMat.uniforms["uTime"].value = clock;
      }

      if (isHomeRef.current) {
        RIG.prog = progressFor(window.scrollY);
      } else {
        // Slow gentle idle animation on other pages
        // Morph back and forth slowly between hero cloud and a wave
        RIG.prog = (Math.sin(clock * 0.15) + 1.0) * 0.5 * 0.8; // oscillates between 0 and 0.8
      }

      RIG.smooth = damp(RIG.smooth, RIG.prog, 5.0, dt);
      RIG.mx = damp(RIG.mx, RIG.tmx, 2.5, dt);
      RIG.my = damp(RIG.my, RIG.tmy, 2.5, dt);

      if (INTRO.t0) {
        const el = (now - INTRO.t0) / 1000;
        RIG.intro = Math.min(1.0, el / 2.0);
      }

      applyCamera();
      updateMorph();

      // Add a slight idle rotation to the nodes points group to make it feel alive
      if (!isHomeRef.current) {
        nodesPoints.rotation.y = clock * 0.05;
        linesSegments.rotation.y = clock * 0.05;
        nodesPoints.rotation.x = clock * 0.02;
        linesSegments.rotation.x = clock * 0.02;
      } else {
        nodesPoints.rotation.set(0, 0, 0);
        linesSegments.rotation.set(0, 0, 0);
      }

      renderer.render(scene, camera);
      frameId = requestAnimationFrame(frame);
    }

    function resize() {
      const w = window.innerWidth;
      const h = window.innerHeight;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      if (nodesMat && nodesMat.uniforms["uPx"]) {
        nodesMat.uniforms["uPx"].value = h;
      }
      measure();
    }

    // Set up listeners
    window.addEventListener("resize", resize, { passive: true });

    const handlePointerMove = (e: PointerEvent) => {
      RIG.tmx = (e.clientX / window.innerWidth) * 2 - 1;
      RIG.tmy = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    // Initial triggers
    resize();
    measure();
    INTRO.t0 = performance.now();
    frameId = requestAnimationFrame(frame);

    // Clean up
    return () => {
      running = false;
      cancelAnimationFrame(frameId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handlePointerMove);

      // Dispose resources
      pointTex.dispose();
      nodesGeo.dispose();
      nodesMat.dispose();
      linesGeo.dispose();
      linesMat.dispose();
      renderer.dispose();
    };
  }, [location.pathname]); // Remount Three.js on route change to cleanly measure or reset idle animations

  return (
    <>
      <canvas ref={canvasRef} id="gl" />
      <div id="vignette" />
      <div id="grid-overlay" />
    </>
  );
}
