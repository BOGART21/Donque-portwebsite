import { FileText, Menu, Moon, Sun, X } from 'lucide-react';
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { triggerClickEffect } from '../utils/clickEffects';

interface NavbarProps {
  theme: 'ocean' | 'lagoon';
  onToggleTheme: () => void;
  onOpenCV: () => void;
}

const navItems = [
  { id: 'overview', label: 'Overview' },
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills' },
  { id: 'trainings', label: 'Seminars' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar({ theme, onToggleTheme, onOpenCV }: NavbarProps) {
  const [activeId, setActiveId] = useState('overview');
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [themeAnimating, setThemeAnimating] = useState(false);

  const navTrackRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const [pillStyle, setPillStyle] = useState<{ left: number; width: number; opacity: number }>({
    left: 0,
    width: 0,
    opacity: 0,
  });

  const updatePillIndicator = useCallback(() => {
    const track = navTrackRef.current;
    const activeEl = itemRefs.current[activeId];
    if (!track || !activeEl) return;

    const trackRect = track.getBoundingClientRect();
    const elRect = activeEl.getBoundingClientRect();

    setPillStyle({
      left: elRect.left - trackRect.left,
      width: elRect.width,
      opacity: 1,
    });
  }, [activeId]);

  useLayoutEffect(() => {
    updatePillIndicator();
  }, [updatePillIndicator]);

  useEffect(() => {
    window.addEventListener('resize', updatePillIndicator);
    return () => window.removeEventListener('resize', updatePillIndicator);
  }, [updatePillIndicator]);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(1, scrollTop / docHeight) : 0);

      const offset = 150;
      for (let i = navItems.length - 1; i >= 0; i--) {
        const el = document.getElementById(navItems[i].id);
        if (el && el.getBoundingClientRect().top <= offset) {
          setActiveId(navItems[i].id);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string,
    closeMobile = false
  ) => {
    setActiveId(id);
    triggerClickEffect(e, 'aqua-ring');
    if (closeMobile) setMenuOpen(false);
  };

  return (
    <>
      <div
        className="scroll-progress"
        style={{ width: '100%', transform: `scaleX(${scrollProgress})` }}
        aria-hidden="true"
      />

      <header className="navbar navbar--dark-pill">
        <div className="container navbar-inner">
          <a
            href="#overview"
            className="brand brand--buoyant"
            aria-label="Johnlloyd Donque Home"
            onClick={(e) => {
              setActiveId('overview');
              triggerClickEffect(e, 'gold-bubbles');
            }}
          >
            <img src="/logo.png" alt="Johnlloyd logo" className="brand-logo-img" />
            <span>JOHNLLOYD</span>
          </a>

          {/* Dark rounded pill-track navigation bar with sliding active pill */}
          <nav className="nav-pill-track" ref={navTrackRef} aria-label="Primary navigation">
            <span
              className="nav-sliding-pill"
              style={{
                transform: `translateX(${pillStyle.left}px)`,
                width: `${pillStyle.width}px`,
                opacity: pillStyle.opacity,
              }}
              aria-hidden="true"
            />
            {navItems.map((item) => (
              <a
                key={item.id}
                ref={(el) => {
                  itemRefs.current[item.id] = el;
                }}
                href={`#${item.id}`}
                className={`nav-pill-item ${activeId === item.id ? 'is-active' : ''}`}
                onClick={(e) => handleNavClick(e, item.id)}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="nav-actions">
            <button
              type="button"
              className="btn-nav-cv"
              onClick={(e) => {
                triggerClickEffect(e, 'bubbles');
                onOpenCV();
              }}
              aria-label="View formatted Curriculum Vitae"
            >
              <FileText size={15} />
              <span>View CV</span>
            </button>

            <button
              type="button"
              className={`nav-icon-btn ${themeAnimating ? 'is-spinning' : ''}`}
              onClick={(e) => {
                triggerClickEffect(e, 'gold-bubbles');
                setThemeAnimating(true);
                window.setTimeout(() => setThemeAnimating(false), 500);
                onToggleTheme();
              }}
              aria-label={`Switch to ${theme === 'ocean' ? 'sunlit lagoon' : 'deep ocean'} mode`}
              title={`Switch to ${theme === 'ocean' ? 'Sunlit Lagoon' : 'Deep Ocean'} mode`}
            >
              {theme === 'ocean' ? <Sun size={16} /> : <Moon size={16} />}
            </button>

            <button
              type="button"
              className="nav-icon-btn mobile-menu-btn"
              onClick={(e) => {
                triggerClickEffect(e, 'coral-pop');
                setMenuOpen((prev) => !prev);
              }}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav className="mobile-drawer" aria-label="Mobile navigation">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`mobile-pill-link ${activeId === item.id ? 'is-active' : ''}`}
                onClick={(e) => handleNavClick(e, item.id, true)}
              >
                {item.label}
              </a>
            ))}
          </nav>
        )}
      </header>
    </>
  );
}
