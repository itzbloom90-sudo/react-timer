import { useEffect, useRef } from "react";

interface Wave {
  amplitude: number;
  wavelength: number;
  speed: number;
  phase: number;
  yOffset: number;
  colorA: string;
  colorB: string;
  lineWidth: number;
}

const WAVES: Wave[] = [
  { amplitude: 26, wavelength: 260, speed: 0.35, phase: 0, yOffset: 0.35, colorA: "#4C6EF5", colorB: "#B24CF5", lineWidth: 1.4 },
  { amplitude: 18, wavelength: 340, speed: 0.22, phase: 2, yOffset: 0.55, colorA: "#8A4CF5", colorB: "#F54C9B", lineWidth: 1.1 },
  { amplitude: 34, wavelength: 200, speed: 0.28, phase: 4, yOffset: 0.7, colorA: "#4CD3F5", colorB: "#4C6EF5", lineWidth: 1.2 },
];

function AnimatedBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let frameId = 0;
    let start = performance.now();

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (time: number) => {
      const elapsed = (time - start) / 1000;
      ctx.clearRect(0, 0, width, height);

      for (const wave of WAVES) {
        const gradient = ctx.createLinearGradient(0, 0, width, 0);
        gradient.addColorStop(0, wave.colorA);
        gradient.addColorStop(1, wave.colorB);

        ctx.beginPath();
        ctx.strokeStyle = gradient;
        ctx.lineWidth = wave.lineWidth;
        ctx.globalAlpha = 0.35;

        const baseY = height * wave.yOffset;
        for (let x = 0; x <= width; x += 4) {
          const y =
            baseY +
            Math.sin(x / wave.wavelength + elapsed * wave.speed + wave.phase) * wave.amplitude;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      frameId = requestAnimationFrame(draw);
    };

    const handleResize = () => resize();

    resize();
    frameId = requestAnimationFrame(draw);
    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return <canvas ref={canvasRef} className="animated-background" aria-hidden="true" />;
}

export default AnimatedBackground;
