import { useEffect, useRef } from 'react';

type SparklesCoreProps = {
  background?: string;
  minSize?: number;
  maxSize?: number;
  particleDensity?: number;
  className?: string;
  particleColor?: string;
};

type Particle = {
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  alpha: number;
  twinkleSpeed: number;
  phase: number;
};

function SparklesCore({
  background = 'transparent',
  minSize = 0.4,
  maxSize = 1,
  particleDensity = 1200,
  className = '',
  particleColor = '#FFFFFF',
}: SparklesCoreProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const frameRef = useRef<number | null>(null);
  const particlesRef = useRef<Particle[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return undefined;
    }

    if (process.env.NODE_ENV === 'test') {
      return undefined;
    }

    let ctx: CanvasRenderingContext2D | null = null;
    try {
      ctx = canvas.getContext('2d');
    } catch (error) {
      return undefined;
    }

    if (!ctx) {
      return undefined;
    }

    const root = canvas.parentElement;
    if (!root) {
      return undefined;
    }

    const createParticle = (width: number, height: number): Particle => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: minSize + Math.random() * (maxSize - minSize),
      speedX: (Math.random() - 0.5) * 0.50,
      speedY: 0.18 + Math.random() * 0.72,
      alpha: 0.18 + Math.random() * 0.9,
      twinkleSpeed: 0.004 + Math.random() * 0.021,
      phase: Math.random() * Math.PI * 2,
    });

    const resize = () => {
      const width = root.clientWidth;
      const height = root.clientHeight;
      const dpr = window.devicePixelRatio || 1;

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.scale(dpr, dpr);

      const count = Math.max(70, Math.floor((width * height) / particleDensity));
      particlesRef.current = Array.from({ length: count }, () => createParticle(width, height));
    };

    const tick = () => {
      const width = root.clientWidth;
      const height = root.clientHeight;

      ctx.clearRect(0, 0, width, height);

      particlesRef.current.forEach((p: Particle) => {
        p.x += p.speedX;
        p.y += p.speedY;
        p.phase += p.twinkleSpeed;

        if (p.y > height + 14) {
          p.y = -10;
          p.x = Math.random() * width;
        }

        if (p.x < -12) {
          p.x = width + 8;
        }

        if (p.x > width + 12) {
          p.x = -8;
        }

        const glow = 0.15 + 0.85 * (0.5 + 0.5 * Math.sin(p.phase));

        ctx.globalAlpha = p.alpha * glow;
        ctx.fillStyle = particleColor;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      });

      frameRef.current = requestAnimationFrame(tick);
    };

    canvas.style.background = background;
    resize();
    tick();

    window.addEventListener('resize', resize);

    return () => {
      if (frameRef.current) {
        cancelAnimationFrame(frameRef.current);
      }
      window.removeEventListener('resize', resize);
    };
  }, [background, maxSize, minSize, particleColor, particleDensity]);

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />;
}

export default SparklesCore;