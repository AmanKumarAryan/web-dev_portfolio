"use client";

import { useEffect, useRef } from "react";

type Petal = {
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  rot: number;
  rotSpeed: number;
  sway: number;
  swaySpeed: number;
  opacity: number;
  hue: number;
};

const PETAL_COLORS = ["#e8a7bb", "#f4c6d3", "#d98aa3", "#f0b8c8"];

function drawPetal(
  ctx: CanvasRenderingContext2D,
  petal: Petal,
) {
  ctx.save();
  ctx.translate(petal.x, petal.y);
  ctx.rotate(petal.rot);
  ctx.globalAlpha = petal.opacity;
  ctx.fillStyle = PETAL_COLORS[petal.hue % PETAL_COLORS.length];
  const s = petal.size;
  ctx.beginPath();
  ctx.moveTo(0, -s);
  ctx.bezierCurveTo(s * 0.6, -s * 0.6, s * 0.6, s * 0.4, 0, s);
  ctx.bezierCurveTo(-s * 0.6, s * 0.4, -s * 0.6, -s * 0.6, 0, -s);
  ctx.fill();
  ctx.restore();
}

export function PetalField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const setSize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    setSize();

    const count = Math.min(46, Math.round(width / 26));
    const petals: Petal[] = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: 5 + Math.random() * 7,
      speedY: 0.35 + Math.random() * 0.8,
      speedX: -0.3 + Math.random() * 0.3,
      rot: Math.random() * Math.PI * 2,
      rotSpeed: -0.01 + Math.random() * 0.02,
      sway: Math.random() * Math.PI * 2,
      swaySpeed: 0.01 + Math.random() * 0.02,
      opacity: 0.4 + Math.random() * 0.5,
      hue: Math.floor(Math.random() * PETAL_COLORS.length),
    }));

    let boost = 0;
    let lastScroll = window.scrollY;
    const onScroll = () => {
      const delta = Math.abs(window.scrollY - lastScroll);
      boost = Math.min(6, boost + delta * 0.02);
      lastScroll = window.scrollY;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", setSize);

    let frame = 0;
    const render = () => {
      ctx.clearRect(0, 0, width, height);
      boost *= 0.94;
      for (const p of petals) {
        p.sway += p.swaySpeed;
        p.y += p.speedY + boost;
        p.x += p.speedX + Math.sin(p.sway) * 0.6;
        p.rot += p.rotSpeed;
        if (p.y > height + 20) {
          p.y = -20;
          p.x = Math.random() * width;
        }
        if (p.x > width + 20) p.x = -20;
        if (p.x < -20) p.x = width + 20;
        drawPetal(ctx, p);
      }
      frame = requestAnimationFrame(render);
    };
    frame = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", setSize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10"
    />
  );
}
