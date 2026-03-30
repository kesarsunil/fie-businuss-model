import { ReactNode, useEffect, useMemo, useRef } from 'react';
import { gsap } from 'gsap';

type BackgroundLinesProps = {
  children: ReactNode;
  className?: string;
  duration?: number;
};

type Ray = {
  id: string;
  angle: number;
  near: number;
  far: number;
  length: number;
  color: string;
};

const COLORS = [
  '#46A5CA',
  '#8C2F2F',
  '#4FAE4D',
  '#D6590C',
  '#247AFB',
  '#A534A0',
  '#A8A438',
  '#46A29C',
  '#D7C200',
  '#59BBEB',
  '#55BC54',
  '#9F39A5',
];

const CENTER_X = 720;
const CENTER_Y = 450;

function polarToCartesian(cx: number, cy: number, radius: number, angleDeg: number) {
  const angle = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: cx + radius * Math.cos(angle),
    y: cy + radius * Math.sin(angle),
  };
}

function BackgroundLines({ children, className = '', duration = 18 }: BackgroundLinesProps) {
  const lineRefs = useRef<Array<SVGLineElement | null>>([]);

  const rays = useMemo<Ray[]>(() => {
    const generated: Ray[] = [];
    let idx = 0;

    for (let layer = 0; layer < 2; layer += 1) {
      for (let deg = 0; deg < 360; deg += 18) {
        const angle = deg + layer * 2.7;
        const near = 80 + layer * 26 + (deg % 7) * 3.4;
        const far = 690 + layer * 92 + (deg % 11) * 6.2;
        const length = 14 + (deg % 4) * 2.4;

        generated.push({
          id: `ray-${layer}-${deg}`,
          angle,
          near,
          far,
          length,
          color: COLORS[idx % COLORS.length],
        });

        idx += 1;
      }
    }

    return generated;
  }, []);

  useEffect(() => {
    const timelines: gsap.core.Timeline[] = [];

    lineRefs.current.forEach((line, index) => {
      if (!line) {
        return;
      }

      const ray = rays[index];
      if (!ray) {
        return;
      }

      const startDelay = -Math.random() * duration;
      const pathDuration = duration + (index % 4) * 0.8;

      const nearStart = polarToCartesian(CENTER_X, CENTER_Y, ray.near, ray.angle);
      const nearEnd = polarToCartesian(CENTER_X, CENTER_Y, ray.near + ray.length, ray.angle);
      const farStart = polarToCartesian(CENTER_X, CENTER_Y, ray.far, ray.angle);
      const farEnd = polarToCartesian(CENTER_X, CENTER_Y, ray.far + ray.length, ray.angle);

      gsap.set(line, {
        attr: {
          x1: nearStart.x,
          y1: nearStart.y,
          x2: nearEnd.x,
          y2: nearEnd.y,
        },
        opacity: 0,
      });

      const tl = gsap.timeline({
        repeat: -1,
        delay: startDelay,
      });

      tl.to(line, { opacity: 0.9, duration: 0.2, ease: 'sine.out' })
        .to(
          line,
          {
            attr: {
              x1: farStart.x,
              y1: farStart.y,
              x2: farEnd.x,
              y2: farEnd.y,
            },
            duration: pathDuration,
            ease: 'none',
          },
          0
        )
        .to(line, { opacity: 0, duration: 0.35, ease: 'sine.in' }, pathDuration * 0.82);

      timelines.push(tl);
    });

    return () => {
      timelines.forEach((tl) => tl.kill());
    };
  }, [duration, rays]);

  return (
    <section className={`background-lines-page ${className}`}>
      <svg
        viewBox="0 0 1440 900"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="background-lines-svg"
        aria-hidden="true"
      >
        {rays.map((ray, idx) => (
          <line
            key={ray.id}
            ref={(el) => {
              lineRefs.current[idx] = el;
            }}
            stroke={ray.color}
            strokeWidth="2.3"
            strokeLinecap="round"
          />
        ))}
      </svg>
      <div className="background-lines-content">{children}</div>
    </section>
  );
}

export default BackgroundLines;
