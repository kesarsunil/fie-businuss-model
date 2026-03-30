import { useEffect, useRef, useState } from 'react';
import './App.css';
import BackgroundLines from './components/BackgroundLines';
import MultiStepLoader from './components/MultiStepLoader';
import SparklesPreview from './components/SparklesPreview';

const loadingStates: string[] = [
  'Checking the user...',
  'Connecting to the server...',
  'Establishing secure connection...',
  'Sending authentication request...',
  'Verifying credentials with the backend...',
  'Retrieving user data from the database...',
  'Connection successful! Redirecting you...',
  'Done...',
];

type Screen = 'sparkles' | 'home';

const showcaseCards = [
  {
    id: 'card-1',
    className: 'showcase-card card-top-left',
    src: '/Screenshot 2026-03-29 164509.png',
    alt: 'Dashboard interface on desktop',
  },
  {
    id: 'card-2',
    className: 'showcase-card card-top-right',
    src: '/Screenshot 2026-03-29 164951.png',
    alt: 'Globe visualization with connected people',
  },
  {
    id: 'card-3',
    className: 'showcase-card card-mid-left',
    src: '/Screenshot 2026-03-31 012142.png',
    alt: 'Keyboard and modern workspace setup',
  },
  {
    id: 'card-4',
    className: 'showcase-card card-mid-right',
    src: '/Screenshot 2026-03-31 012200.png',
    alt: 'Landing page design with gradient accent',
  },
  {
    id: 'card-5',
    className: 'showcase-card card-bottom-left',
    src: '/Screenshot 2026-03-31 012230.png',
    alt: 'Creative image generation scene',
  },
  {
    id: 'card-6',
    className: 'showcase-card card-bottom-right',
    src: '/Screenshot 2026-03-31 012246.png',
    alt: 'Website panel and landing page mockup',
  },
];

const socialLinks = [
  { id: 'instagram', label: 'Instagram', href: 'https://instagram.com', short: 'IG' },
  { id: 'facebook', label: 'Facebook', href: 'https://facebook.com', short: 'FB' },
  { id: 'x', label: 'X', href: 'https://x.com', short: 'X' },
  { id: 'linkedin', label: 'LinkedIn', href: 'https://linkedin.com', short: 'IN' },
];

const mainNavLinks = [
  { id: 'home', label: 'HOME', target: 'home-section' },
  { id: 'images', label: 'IMAGES', target: 'showcase-section' },
  { id: 'ideas', label: 'IDEAS', target: 'insights-section' },
  { id: 'videos', label: 'VIDEOS', target: 'black-section' },
];

const stickyContent = [
  {
    title: 'FULL SCAN',
    description:
      'Analyzes websites in real-time to identify malicious scripts, phishing attempts, and ransomware threats before they affect users.',
    previewImage: '/Screenshot 2026-03-31 012142.png',
    previewAlt: 'Ransomware detection dashboard overview',
  },
  {
    title: 'CONTINOUS SCAN',
    description:
      'Monitors installed applications to detect suspicious behavior such as unauthorized encryption or unusual activity patterns.',
    previewImage: '/Screenshot 2026-03-29 164951.png',
    previewAlt: 'Detected threats dashboard view',
  },
  {
    title: 'FILE SCAN',
    description:
      'Scans files and classifies them as safe or unsafe using intelligent detection algorithms to prevent harmful downloads.',
    previewImage: '/Screenshot 2026-03-31 012230.png',
    previewAlt: 'File scan results and upload interface',
  },
];

type FeatureTab = {
  title: string;
  value: string;
  videoSrc: string;
  videoLabel: string;
};

const featureTabs: FeatureTab[] = [
  {
    title: 'Full Scan',
    value: 'full-scan',
    videoSrc: '/Recording 2026-03-31 005224vadwani11.mp4',
    videoLabel: 'Full scan demo video',
  },
  {
    title: 'File Scan',
    value: 'file-scan',
    videoSrc: '/Recording 2026-03-31 011545vadvani 222.mp4',
    videoLabel: 'File scan demo video',
  },
  {
    title: 'Continuous Scan',
    value: 'continuous-scan',
    videoSrc: '/Recording 2026-03-31 011850vadvani 3333.mp4',
    videoLabel: 'Continuous scan demo video',
  },
];

function App() {
  const [screen, setScreen] = useState<Screen>('sparkles');
  const [loading, setLoading] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  const [buttonPulse, setButtonPulse] = useState(false);
  const [activeStickyCard, setActiveStickyCard] = useState(0);
  const [activeFeatureTab, setActiveFeatureTab] = useState(featureTabs[0].value);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const stickyPanelRef = useRef<HTMLDivElement | null>(null);

  const clearTimers = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  };

  const startLoading = () => {
    if (loading || screen === 'home') {
      return;
    }

    clearTimers();
    setButtonPulse(true);
    setLoading(true);
    setActiveStep(0);

    const totalDuration = 5000;
    const stepDuration = totalDuration / loadingStates.length;

    intervalRef.current = setInterval(() => {
      setActiveStep((prev) => (prev < loadingStates.length - 1 ? prev + 1 : prev));
    }, stepDuration);

    timeoutRef.current = setTimeout(() => {
      clearTimers();
      setLoading(false);
      setButtonPulse(false);
      setScreen('home');
    }, totalDuration);
  };

  useEffect(() => {
    return () => clearTimers();
  }, []);

  const scrollToShowcase = () => {
    const target = document.getElementById('showcase-section');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const scrollToSection = (targetId: string) => {
    const target = document.getElementById(targetId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleStickyScroll = () => {
    if (!stickyPanelRef.current) {
      return;
    }

    const { scrollTop, scrollHeight, clientHeight } = stickyPanelRef.current;
    const scrollRange = Math.max(1, scrollHeight - clientHeight);
    const progress = scrollTop / scrollRange;
    const nextIndex = Math.min(
      stickyContent.length - 1,
      Math.round(progress * (stickyContent.length - 1)),
    );
    setActiveStickyCard(nextIndex);
  };

  const selectedFeatureTab =
    featureTabs.find((tab) => tab.value === activeFeatureTab) ?? featureTabs[0];

  return (
    <div className="app-shell">
      {screen === 'sparkles' ? (
        <main className={`sparkles-page ${loading ? 'loading' : ''}`}>
          <SparklesPreview>
            <button
              className={`load-button ${buttonPulse ? 'clicked' : ''}`}
              onClick={startLoading}
              disabled={loading}
              type="button"
            >
              {loading ? 'Loading...' : 'Click to load'}
            </button>
          </SparklesPreview>

          <MultiStepLoader
            loading={loading}
            loadingStates={loadingStates}
            activeStep={activeStep}
          />
        </main>
      ) : (
        <>
          <BackgroundLines className="landing-lines">
            <div className="landing-shell" id="home-section">
              <nav className="floating-nav" aria-label="Primary navigation">
                <button
                  type="button"
                  className="floating-nav-brand"
                  onClick={() => scrollToSection('home-section')}
                >
                  <span className="floating-nav-mark">SS</span>
                  <span className="floating-nav-brand-text">Secure System</span>
                </button>

                <div className="floating-nav-center">
                  {mainNavLinks.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      className="floating-nav-link"
                      onClick={() => scrollToSection(item.target)}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>

                <div className="floating-nav-actions">
                  <button type="button" className="floating-nav-lang">EN</button>
                  <button
                    type="button"
                    className="floating-nav-contact"
                    onClick={() => scrollToSection('custom-footer-section')}
                  >
                    CONTACT US
                  </button>
                </div>
              </nav>

              <h1 className="landing-title landing-title-top">
                SECURE SYSTEM
              </h1>

              <p className="landing-subtitle landing-subtitle-left">
                Smart Ransomware Detection System
                <br />
                Protecting your apps, websites, and files
                <br />
                with intelligent security solutions.
                <br />
                Our system detects, analyzes, and prevents
                <br />
                ransomware attacks in real-time using advanced
                <br />
                monitoring and classification techniques.
              </p>

              <div className="scan-info-block" aria-label="Protection initialization status">
                <p>Scanning Threats...</p>
                <p>Securing Your Digital World...</p>
                <p>Initializing Protection System...</p>
              </div>

              <div className="social-row" aria-label="Social media links">
                {socialLinks.map((item) => (
                  <a
                    key={item.id}
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="social-link"
                    aria-label={item.label}
                  >
                    {item.short}
                  </a>
                ))}
              </div>

              <button className="down-arrow-btn" type="button" onClick={scrollToShowcase}>
                ↓
              </button>
            </div>
          </BackgroundLines>

          <section id="showcase-section" className="image-showcase-section">
            <div className="showcase-grid" aria-hidden="true">
              {showcaseCards.map((card) => (
                <article className={card.className} key={card.id}>
                  <img src={card.src} alt={card.alt} loading="lazy" />
                </article>
              ))}
            </div>

            <div className="showcase-text-wrap">
              <h2 className="showcase-title">
                State of the idea, cutting edge
                <br />
                images, everywhere.
              </h2>
            </div>
          </section>

          <section id="insights-section" className="insights-section">
            <div className="sticky-scroll-shell">
              <div
                className="sticky-scroll-list"
                ref={stickyPanelRef}
                onScroll={handleStickyScroll}
              >
                {stickyContent.map((item, index) => (
                  <article key={item.title} className="sticky-item">
                    <h3
                      className={`sticky-item-title ${activeStickyCard === index ? 'is-active' : ''}`}
                    >
                      {item.title}
                    </h3>
                    <p
                      className={`sticky-item-description ${activeStickyCard === index ? 'is-active' : ''}`}
                    >
                      {item.description}
                    </p>
                  </article>
                ))}
                <div className="sticky-scroll-end-space" />
              </div>

              <div
                className="sticky-preview-card"
              >
                <img
                  className="sticky-preview-image"
                  src={stickyContent[activeStickyCard].previewImage}
                  alt={stickyContent[activeStickyCard].previewAlt}
                />
              </div>
            </div>
          </section>

          <section id="black-section" className="black-section">
            <div className="black-section-inner">
              <div className="feature-tabs-wrap">
                <div className="feature-tabs-nav" role="tablist" aria-label="Feature tabs">
                  {featureTabs.map((tab) => (
                    <button
                      key={tab.value}
                      type="button"
                      role="tab"
                      aria-selected={activeFeatureTab === tab.value}
                      className={`feature-tab-btn ${activeFeatureTab === tab.value ? 'is-active' : ''}`}
                      onClick={() => setActiveFeatureTab(tab.value)}
                    >
                      {tab.title}
                    </button>
                  ))}
                </div>

                <article className="feature-tab-panel" role="tabpanel">
                  <video
                    className="feature-tab-video"
                    src={selectedFeatureTab.videoSrc}
                    aria-label={selectedFeatureTab.videoLabel}
                    controls
                    autoPlay
                    muted
                    loop
                    playsInline
                  />
                </article>
              </div>
            </div>
          </section>

          <footer id="custom-footer-section" className="custom-footer-section">
            <div className="custom-footer-grid">
              <div className="custom-footer-brand-col">
                <h4 className="custom-footer-brand">Secure System</h4>
                <p className="custom-footer-copy">Copyright Secure System 2026. All rights reserved.</p>
              </div>

              <div className="custom-footer-col">
                <h5 className="custom-footer-title">Pages</h5>
                <p>All Products</p>
                <p>Studio</p>
                <p>Clients</p>
                <p>Pricing</p>
                <p>Blog</p>
              </div>

              <div className="custom-footer-col">
                <h5 className="custom-footer-title">Socials</h5>
                <p>Facebook</p>
                <p>Instagram</p>
                <p>Twitter</p>
                <p>LinkedIn</p>
              </div>

              <div className="custom-footer-col">
                <h5 className="custom-footer-title">Legal</h5>
                <p>Privacy Policy</p>
                <p>Terms of Service</p>
                <p>Cookie Policy</p>
              </div>

              <div className="custom-footer-col">
                <h5 className="custom-footer-title">Register</h5>
                <p>Sign Up</p>
                <p>Login</p>
                <p>Forgot Password</p>
              </div>
            </div>

            <div className="custom-footer-bigtext" aria-hidden="true">SECURE SYSTEM</div>

          </footer>
        </>
      )}
    </div>
  );
}

export default App;
