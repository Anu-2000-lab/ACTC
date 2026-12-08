import { useEffect, useRef } from 'react';

export function CircuitCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    let width = 0;
    let height = 0;

    interface PulseNode {
      col: number;
      row: number;
      phase: number;
      speed: number;
      isGold: boolean;
    }

    const spacing = 42;
    let nodes: PulseNode[] = [];

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const cols = Math.ceil(width / spacing) + 1;
      const rows = Math.ceil(height / spacing) + 1;
      nodes = [];
      for (let i = 0; i < 16; i++) {
        nodes.push({
          col: Math.floor(Math.random() * cols),
          row: Math.floor(Math.random() * rows),
          phase: Math.random() * Math.PI * 2,
          speed: 0.015 + Math.random() * 0.02,
          isGold: i % 5 === 0,
        });
      }
    };

    resize();
    window.addEventListener('resize', resize);

    const drawFrame = (time: number) => {
      ctx.clearRect(0, 0, width, height);

      const cols = Math.ceil(width / spacing) + 1;
      const rows = Math.ceil(height / spacing) + 1;

      // Subtle architectural dot grid
      ctx.fillStyle = 'rgba(148, 163, 184, 0.14)';
      for (let c = 0; c < cols; c++) {
        for (let r = 0; r < rows; r++) {
          ctx.beginPath();
          ctx.arc(c * spacing, r * spacing, 1.1, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Subtle circuit orthogonal traces connecting active nodes
      ctx.lineWidth = 1;
      for (let i = 0; i < nodes.length; i++) {
        const node = nodes[i];
        const x = node.col * spacing;
        const y = node.row * spacing;
        const alpha = prefersReduced
          ? 0.25
          : 0.15 + 0.35 * (0.5 + 0.5 * Math.sin(node.phase + time * 0.001 * (node.speed * 45)));

        const color = node.isGold
          ? `rgba(245, 158, 11, ${alpha})`
          : `rgba(37, 99, 235, ${alpha})`;

        // Short orthogonal trace
        ctx.strokeStyle = node.isGold
          ? `rgba(245, 158, 11, ${alpha * 0.45})`
          : `rgba(37, 99, 235, ${alpha * 0.5})`;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x + spacing, y);
        ctx.lineTo(x + spacing, y + spacing);
        ctx.stroke();

        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(x, y, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!prefersReduced) {
        rafId = requestAnimationFrame(drawFrame);
      }
    };

    if (prefersReduced) {
      drawFrame(0);
    } else {
      rafId = requestAnimationFrame(drawFrame);
    }

    return () => {
      window.removeEventListener('resize', resize);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 h-full w-full opacity-90"
      aria-hidden="true"
    />
  );
}
