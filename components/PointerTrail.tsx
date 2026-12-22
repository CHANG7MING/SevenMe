"use client";

import { useEffect, useRef } from "react";

type TrailParticle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  life: number;
  maxLife: number;
};

const dprLimit = 1.5;

function clearCanvas(context: CanvasRenderingContext2D, canvas: HTMLCanvasElement, dpr: number) {
  context.save();
  context.setTransform(1, 0, 0, 1, 0, 0);
  context.clearRect(0, 0, canvas.width, canvas.height);
  context.restore();
  context.setTransform(dpr, 0, 0, dpr, 0, 0);
}

export default function PointerTrail() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;

    const dpr = Math.min(window.devicePixelRatio || 1, dprLimit);
    const particles: TrailParticle[] = [];
    const state = { x: 0, y: 0, lastSpawn: 0, hasPosition: false };
    let width = 0;
    let height = 0;
    let frame = 0;
    let lastTime = 0;
    let documentVisible = !document.hidden;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const getPalette = () =>
      document.documentElement.dataset.theme === "dark" ? [180, 147, 255] : [22, 104, 220];

    const draw = (time: number) => {
      const delta = lastTime ? Math.min(time - lastTime, 40) : 16;
      lastTime = time;
      clearCanvas(context, canvas, dpr);

      if (particles.length === 0) {
        frame = 0;
        lastTime = 0;
        return;
      }

      const [red, green, blue] = getPalette();
      context.save();
      context.globalCompositeOperation = "lighter";
      context.shadowColor = `rgba(${red}, ${green}, ${blue}, .38)`;
      context.shadowBlur = 1.8;

      for (let index = particles.length - 1; index >= 0; index -= 1) {
        const particle = particles[index];
        particle.life -= delta;
        if (particle.life <= 0) {
          particles.splice(index, 1);
          continue;
        }
        const progress = particle.life / particle.maxLife;
        particle.x += particle.vx * delta;
        particle.y += particle.vy * delta;
        particle.vx *= Math.pow(0.94, delta / 16);
        particle.vy *= Math.pow(0.94, delta / 16);
        context.fillStyle = `rgba(${red}, ${green}, ${blue}, ${Math.min(1, progress * progress * 1.12)})`;
        context.beginPath();
        context.arc(
          particle.x,
          particle.y,
          Math.max(0.52, particle.radius * (0.58 + progress * 0.42)),
          0,
          Math.PI * 2,
        );
        context.fill();
      }
      context.restore();
      frame = window.requestAnimationFrame(draw);
    };

    const schedule = () => {
      if (!documentVisible || frame || particles.length === 0) return;
      lastTime = 0;
      frame = window.requestAnimationFrame(draw);
    };

    const spawn = (x: number, y: number, movementX: number, movementY: number, ratio: number) => {
      const distance = Math.hypot(movementX, movementY) || 1;
      const directionX = movementX / distance;
      const directionY = movementY / distance;
      const perpendicularX = -directionY;
      const perpendicularY = directionX;
      const spread = (Math.random() - 0.5) * 3.4;
      const lag = 2 + Math.random() * 7;
      const life = 280 + Math.random() * 240;

      particles.push({
        x: x - movementX * (1 - ratio) - directionX * lag + perpendicularX * spread,
        y: y - movementY * (1 - ratio) - directionY * lag + perpendicularY * spread,
        vx: -directionX * (0.08 + Math.random() * 0.12) + perpendicularX * spread * 0.025,
        vy: -directionY * (0.08 + Math.random() * 0.12) + perpendicularY * spread * 0.025 - 0.015,
        radius: 1.05 + Math.random() * 1.05,
        life,
        maxLife: life,
      });

      if (particles.length > 34) particles.splice(0, particles.length - 34);
    };

    const onPointerMove = (event: PointerEvent) => {
      if (!state.hasPosition) {
        state.x = event.clientX;
        state.y = event.clientY;
        state.lastSpawn = event.timeStamp;
        state.hasPosition = true;
      }

      const movementX = event.clientX - state.x;
      const movementY = event.clientY - state.y;
      const distance = Math.hypot(movementX, movementY);
      const elapsed = event.timeStamp - state.lastSpawn;
      if (distance >= 2 || elapsed >= 24) {
        const particleCount = Math.min(3, Math.max(1, Math.ceil(distance / 8)));
        for (let index = 0; index < particleCount; index += 1) {
          spawn(event.clientX, event.clientY, movementX, movementY, (index + 1) / particleCount);
        }
        state.x = event.clientX;
        state.y = event.clientY;
        state.lastSpawn = event.timeStamp;
      }
      schedule();
    };

    const stop = () => {
      state.hasPosition = false;
      particles.length = 0;
      if (frame) window.cancelAnimationFrame(frame);
      frame = 0;
      lastTime = 0;
      clearCanvas(context, canvas, dpr);
    };

    const handleVisibility = () => {
      documentVisible = !document.hidden;
      if (documentVisible) schedule();
      else stop();
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("blur", stop);
    document.addEventListener("mouseleave", stop);
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      stop();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("blur", stop);
      document.removeEventListener("mouseleave", stop);
      document.removeEventListener("visibilitychange", handleVisibility);
      clearCanvas(context, canvas, dpr);
    };
  }, []);

  return <canvas ref={canvasRef} className="pointer-canvas" aria-hidden="true" />;
}
