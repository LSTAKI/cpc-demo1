import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

/**
 * Original algorithmic node-field background.
 *
 * A slow constellation of drifting nodes and procedural connections,
 * drawn on a lightweight 2D canvas (no WebGL dependency). It adapts
 * density to viewport size, caps pixel ratio for low-powered devices,
 * renders a single static frame under prefers-reduced-motion, and
 * pauses when the tab is hidden. If canvas fails, the CSS gradient
 * layers underneath keep the design complete.
 */
export function HeroCanvas({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    interface Node {
      x: number;
      y: number;
      vx: number;
      vy: number;
      r: number;
      accent: boolean;
    }

    let width = 0;
    let height = 0;
    let nodes: Node[] = [];
    let raf = 0;
    let last = 0;

    const INK = "226, 236, 248"; // cool silver-white
    const COBALT = "43, 149, 255"; // electric cobalt accent

    const seed = () => {
      const isMobile = width < 768;
      const target = Math.min(isMobile ? 34 : 80, Math.floor((width * height) / 18000));
      nodes = Array.from({ length: Math.max(target, 18) }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.14,
        vy: (Math.random() - 0.5) * 0.14,
        r: 0.8 + Math.random() * 1.4,
        accent: Math.random() < 0.08,
      }));
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed();
      if (reduced) draw(0);
    };

    const draw = (dt: number) => {
      ctx.clearRect(0, 0, width, height);
      const linkDist = Math.min(190, Math.max(120, width / 8));
      const linkDistSq = linkDist * linkDist;

      // connections
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i]!;
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j]!;
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dSq = dx * dx + dy * dy;
          if (dSq > linkDistSq) continue;
          const alpha = (1 - Math.sqrt(dSq) / linkDist) * 0.13;
          const cobalt = a.accent || b.accent;
          ctx.strokeStyle = `rgba(${cobalt ? COBALT : INK}, ${cobalt ? alpha * 1.6 : alpha})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      // nodes
      for (const n of nodes) {
        ctx.fillStyle = n.accent
          ? `rgba(${COBALT}, 0.85)`
          : `rgba(${INK}, 0.4)`;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.accent ? n.r + 0.6 : n.r, 0, Math.PI * 2);
        ctx.fill();

        if (!reduced) {
          n.x += n.vx * dt;
          n.y += n.vy * dt;
          if (n.x < -20) n.x = width + 20;
          if (n.x > width + 20) n.x = -20;
          if (n.y < -20) n.y = height + 20;
          if (n.y > height + 20) n.y = -20;
        }
      }
    };

    const loop = (t: number) => {
      raf = requestAnimationFrame(loop);
      if (document.hidden) {
        last = t;
        return;
      }
      const dt = Math.min((t - last) / 16.7, 3) || 1;
      last = t;
      draw(dt);
    };

    resize();
    window.addEventListener("resize", resize);
    if (!reduced) raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 size-full", className)}
    />
  );
}
