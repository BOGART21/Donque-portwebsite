import { useEffect, useState } from 'react';

interface PreloaderProps {
  onComplete: () => void;
}

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function Preloader({ onComplete }: PreloaderProps) {
  const [hidden, setHidden] = useState(prefersReducedMotion);
  const [removed, setRemoved] = useState(prefersReducedMotion);

  useEffect(() => {
    if (removed) {
      const immediate = window.setTimeout(onComplete, 0);
      return () => window.clearTimeout(immediate);
    }

    const fadeTimer = window.setTimeout(() => {
      setHidden(true);
      onComplete();
    }, 900);

    const removeTimer = window.setTimeout(() => {
      setRemoved(true);
    }, 1500);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(removeTimer);
    };
  }, [onComplete, removed]);

  if (removed) return null;

  return (
    <div className={`preloader ${hidden ? 'is-hidden' : ''}`} aria-hidden="true">
      <div className="preloader-bubbles">
        <span className="preloader-bubble b1" />
        <span className="preloader-bubble b2" />
        <span className="preloader-bubble b3" />
        <span className="preloader-bubble b4" />
      </div>

      <div className="preloader-inner">
        <div className="preloader-mark">
          <div className="preloader-halo">
            <img src="/logo.png" alt="Johnlloyd logo" className="preloader-logo" />
          </div>
          <span>JOHNLLOYD</span>
          <span className="preloader-sub">Diving into Bikini Bottom...</span>
        </div>
        <div className="preloader-bar">
          <div className="preloader-bar-fill" />
        </div>
      </div>
    </div>
  );
}
