import { ReactNode } from 'react';
import SparklesCore from './SparklesCore';

type SparklesPreviewProps = {
  children: ReactNode;
};

function SparklesPreview({ children }: SparklesPreviewProps) {
  return (
    <section className="hero-content">
      <h1 className="hero-title">SECURE SYSTEM</h1>
      <div className="sparkles-stage">
        <div className="glow-line glow-line-wide" />
        <div className="glow-line glow-line-thin" />

        <SparklesCore
          background="transparent"
          minSize={0.35}
          maxSize={1.35}
          particleDensity={340}
          className="sparkles-canvas"
          particleColor="#FFFFFF"
        />

        <div className="sparkles-vignette" />
      </div>

      {children}
    </section>
  );
}

export default SparklesPreview;