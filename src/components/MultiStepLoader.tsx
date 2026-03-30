import { CSSProperties } from 'react';

type MultiStepLoaderProps = {
  loading: boolean;
  loadingStates: string[];
  activeStep: number;
};

function MultiStepLoader({ loading, loadingStates, activeStep }: MultiStepLoaderProps) {
  if (!loading) {
    return null;
  }

  const panelStyle: CSSProperties = {
    width: '100vw',
    height: '100vh',
    maxHeight: '100vh',
    margin: '0 auto',
    borderRadius: 0,
    background: 'transparent',
    backdropFilter: 'none',
    WebkitBackdropFilter: 'none',
    boxShadow: 'none',
    position: 'relative',
    overflow: 'visible',
    display: 'grid',
    placeItems: 'center',
    padding: '0.4rem 0.6rem',
    border: 'none',
  };

  const frameStyle: CSSProperties = {
    width: '100vw',
    height: '100vh',
    borderRadius: 0,
    border: 'none',
    background: 'transparent',
    position: 'relative',
    overflow: 'visible',
    display: 'grid',
    placeItems: 'center',
  };

  const topFadeStyle: CSSProperties = {
    position: 'absolute',
    inset: '0 0 auto 0',
    height: '42%',
    background: 'linear-gradient(to bottom, rgba(0, 0, 0, 0.22), rgba(0, 0, 0, 0))',
    pointerEvents: 'none',
  };

  const sideBlurLeft: CSSProperties = {
    position: 'absolute',
    width: '38%',
    height: '70%',
    left: '-10%',
    top: '16%',
    background: 'rgba(24, 48, 88, 0.28)',
    filter: 'blur(56px)',
    borderRadius: '999px',
    pointerEvents: 'none',
  };

  const sideBlurRight: CSSProperties = {
    position: 'absolute',
    width: '38%',
    height: '70%',
    right: '-10%',
    top: '16%',
    background: 'rgba(22, 46, 85, 0.28)',
    filter: 'blur(56px)',
    borderRadius: '999px',
    pointerEvents: 'none',
  };

  const bottomGlowStyle: CSSProperties = {
    position: 'absolute',
    width: '230px',
    height: '140px',
    left: '50%',
    bottom: '-14%',
    transform: 'translateX(-50%)',
    background: 'rgba(65, 211, 255, 0.28)',
    filter: 'blur(50px)',
    borderRadius: '999px',
    pointerEvents: 'none',
  };

  const listWrapStyle: CSSProperties = {
    width: '100%',
    maxWidth: '460px',
    height: 'min(320px, 56vh)',
    position: 'relative',
    overflow: 'visible',
    padding: '0.15rem 0.65rem',
    transform: 'translateX(100px)',
    margin: 0,
    listStyle: 'none',
    zIndex: 2,
  };

  return (
    <div className="loader-overlay" role="status" aria-live="polite">
      <div className="loader-card" style={panelStyle}>
        <div style={frameStyle}>
          <div aria-hidden="true" style={sideBlurLeft} />
          <div aria-hidden="true" style={sideBlurRight} />
          <div aria-hidden="true" style={bottomGlowStyle} />
          <div aria-hidden="true" style={topFadeStyle} />

          <ul className="loader-list" style={listWrapStyle}>
            {loadingStates.map((state, index) => (
              <li
                key={state}
                className={`loader-item ${
                  index < activeStep ? 'done' : index === activeStep ? 'active' : ''
                }`}
                style={{
                  position: 'absolute',
                  left: '0.65rem',
                  width: 'calc(100% - 1.3rem)',
                  top: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.62rem',
                  fontWeight: 700,
                  fontSize: '0.84rem',
                  letterSpacing: '0.004em',
                  lineHeight: 1,
                  color:
                    index < activeStep
                      ? '#d4d8de'
                      : index === activeStep
                      ? '#83de1c'
                      : '#6b727c',
                  opacity: Math.max(0, 1 - Math.abs(index - activeStep) * 0.22),
                  transform:
                    index === activeStep
                      ? 'translate3d(0, -50%, 0) scale(1.015)'
                      : `translate3d(0, calc(-50% + ${(index - activeStep) * 2.95}rem), 0) scale(0.95)`,
                  transition:
                    'transform 560ms cubic-bezier(0.2, 0.7, 0.2, 1), opacity 420ms ease, color 260ms ease',
                  zIndex: index === activeStep ? 4 : 3,
                }}
              >
                <span
                  className="loader-dot"
                  style={{
                    width: '1.08rem',
                    height: '1.08rem',
                    borderRadius: '999px',
                    border:
                      index < activeStep
                        ? '2px solid rgba(214, 224, 237, 0.72)'
                        : index === activeStep
                        ? '2px solid #83de1c'
                        : '2px solid rgba(127, 137, 151, 0.55)',
                    background:
                      index < activeStep
                        ? 'rgba(182, 196, 216, 0.25)'
                        : index === activeStep
                        ? '#83de1c'
                        : 'transparent',
                    display: 'grid',
                    placeItems: 'center',
                    color: '#ffffff',
                    boxShadow:
                      index === activeStep ? '0 0 20px rgba(131, 222, 28, 0.58)' : 'none',
                    flex: '0 0 auto',
                  }}
                >
                  <svg viewBox="0 0 24 24" className="loader-check" aria-hidden="true" style={{ width: '74%', height: '74%', fill: 'currentColor', opacity: index <= activeStep ? 1 : 0 }}>
                    <path d="M9.2 16.4 5.8 13l-1.4 1.4 4.8 4.8 10-10-1.4-1.4z" />
                  </svg>
                </span>
                <span style={{ fontSize: 'clamp(0.8rem, 1.55vw, 0.9rem)' }}>{state}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default MultiStepLoader;