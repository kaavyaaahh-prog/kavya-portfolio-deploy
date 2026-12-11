import { ArrowUp } from 'lucide-react';
import { AnimatePresence, MotionConfig } from 'motion/react';
import { useEffect, useState } from 'react';
import { AboutEducationSection } from './components/AboutEducationSection';
import { CertificationsSection } from './components/CertificationsSection';
import { CodingProfilesSection } from './components/CodingProfilesSection';
import { ContactSection } from './components/ContactSection';
import { ExperienceSection } from './components/ExperienceSection';
import { Footer } from './components/Footer';
import { HackathonAchievementsSection } from './components/HackathonAchievementsSection';
import { HeroSection } from './components/HeroSection';
import { IntroGate } from './components/IntroGate';
import { NAV_ITEMS, Navbar } from './components/Navbar';
import { NotFoundView } from './components/NotFoundView';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import {
  DEFAULT_THEME_ID,
  PORTFOLIO_THEMES,
  ThemeId,
  getThemeById,
} from './data/themes';

const THEME_STORAGE_KEY = 'kavya-portfolio-theme';

function getInitialThemeId(): ThemeId {
  try {
    let saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'dark') saved = 'midnight-blue';
    if (saved === 'light') saved = 'lavender-dream';
    const match = PORTFOLIO_THEMES.find((t) => t.id === saved);
    if (match) {
      return match.id;
    }
  } catch {
    // Ignore storage errors
  }
  return DEFAULT_THEME_ID;
}

function isKnownPath(pathname: string): boolean {
  return pathname === '/' || pathname === '/index.html' || pathname === '';
}

export default function App() {
  const [themeId, setThemeId] = useState<ThemeId>(getInitialThemeId);
  const [entered, setEntered] = useState<boolean>(false);
  const [activeSection, setActiveSection] = useState<string>('home');
  const [scrollPercent, setScrollPercent] = useState<number>(0);
  const [showBackToTop, setShowBackToTop] = useState<boolean>(false);
  const [pathname, setPathname] = useState<string>(() =>
    typeof window !== 'undefined' ? window.location.pathname : '/'
  );
  const [cursorPos, setCursorPos] = useState<{ x: number; y: number } | null>(
    null
  );

  // Sync selected theme with <html> element, meta theme-color, and localStorage
  useEffect(() => {
    const activeTheme = getThemeById(themeId);
    const root = document.documentElement;
    root.classList.toggle('dark', activeTheme.isDark);
    root.setAttribute('data-theme', activeTheme.id);

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', activeTheme.themeColor);
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, activeTheme.id);
    } catch {
      // Ignore storage errors
    }
  }, [themeId]);

  // Listen to browser back/forward navigation for 404 support
  useEffect(() => {
    const onPopState = () => {
      setPathname(window.location.pathname);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Scroll progress & back-to-top visibility
  useEffect(() => {
    const handleScroll = () => {
      const top = window.scrollY || document.documentElement.scrollTop || 0;
      const height =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;
      const progress = height > 0 ? (top / height) * 100 : 0;
      setScrollPercent(Math.min(100, Math.max(0, progress)));
      setShowBackToTop(top > 420);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [entered]);

  // Active section detection via IntersectionObserver
  useEffect(() => {
    if (!entered || !isKnownPath(pathname)) return;
    const ids = NAV_ITEMS.map((item) => item.id);
    const sectionEls = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (sectionEls.length === 0 || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-32% 0px -58% 0px',
        threshold: 0,
      }
    );

    sectionEls.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [entered, pathname]);

  // Subtle pointer spotlight on fine-pointer desktop devices
  useEffect(() => {
    const finePointer =
      window.matchMedia && window.matchMedia('(pointer: fine)').matches;
    const reducedMotion =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return;

    const onPointerMove = (e: PointerEvent) => {
      setCursorPos({ x: e.clientX, y: e.clientY });
    };
    const onPointerLeave = () => {
      setCursorPos(null);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('mouseleave', onPointerLeave);
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('mouseleave', onPointerLeave);
    };
  }, []);

  const handleReturnHome = () => {
    window.history.pushState({}, '', '/');
    setPathname('/');
    setEntered(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (!isKnownPath(pathname)) {
    return (
      <MotionConfig reducedMotion="user">
        <NotFoundView onReturnHome={handleReturnHome} />
      </MotionConfig>
    );
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen">
        {/* Subtle Pointer Spotlight */}
        {cursorPos && (
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-30 transition-opacity duration-300"
            style={{
              background: `radial-gradient(420px circle at ${cursorPos.x}px ${cursorPos.y}px, var(--spotlight-color), transparent 75%)`,
            }}
          />
        )}

        {/* Top Scroll Progress Indicator */}
        <div
          className="pointer-events-none fixed top-0 right-0 left-0 z-50 h-[2px]"
          aria-hidden="true"
        >
          <div
            className="h-full transition-[width] duration-75"
            style={{
              width: `${scrollPercent}%`,
              background:
                'linear-gradient(90deg, var(--accent-primary), var(--accent-cyan))',
            }}
          />
        </div>

        {/* Full-Screen Entry Welcome Gate */}
        <AnimatePresence>
          {!entered && <IntroGate onEnter={() => setEntered(true)} />}
        </AnimatePresence>

        {/* Main Portfolio Content */}
        <a
          href="#main-content"
          className="fixed -top-24 left-4 z-50 rounded-lg px-4 py-2 text-sm font-semibold focus:top-4"
          style={{
            backgroundColor: 'var(--accent-primary)',
            color: 'var(--text-on-accent)',
          }}
        >
          Skip to main content
        </a>

        <Navbar
          themeId={themeId}
          onSelectTheme={setThemeId}
          activeSection={activeSection}
          onNavigate={(id) => setActiveSection(id)}
        />

        <main id="main-content">
          <HeroSection />
          <AboutEducationSection />
          <SkillsSection />
          <ExperienceSection />
          <ProjectsSection />
          <HackathonAchievementsSection />
          <CertificationsSection />
          <CodingProfilesSection />
          <ContactSection />
        </main>

        <Footer />

        {/* Back to Top Button */}
        {showBackToTop && (
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
            className="fixed right-5 bottom-5 z-40 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border transition-all duration-150 hover:-translate-y-0.5"
            style={{
              backgroundColor: 'var(--bg-card)',
              borderColor: 'var(--accent-border)',
              color: 'var(--text-primary)',
              boxShadow: 'var(--shadow-card)',
            }}
          >
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
          </button>
        )}
      </div>
    </MotionConfig>
  );
}
