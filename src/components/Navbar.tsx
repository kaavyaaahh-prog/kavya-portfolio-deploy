import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { ThemeId } from '../data/themes';
import { ThemeSelector } from './ThemeSelector';

export interface NavItem {
  id: string;
  label: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
];

interface NavbarProps {
  themeId: ThemeId;
  onSelectTheme: (id: ThemeId) => void;
  activeSection: string;
  onNavigate?: (id: string) => void;
}

export function Navbar({
  themeId,
  onSelectTheme,
  activeSection,
  onNavigate,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1280) {
        setMobileOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    if (onNavigate) {
      onNavigate(id);
    }
  };

  return (
    <header
      className="sticky top-0 z-40 border-b backdrop-blur-md transition-colors duration-200"
      style={{
        backgroundColor: 'var(--bg-glass)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      <div className="mx-auto flex min-h-[68px] max-w-6xl items-center justify-between gap-4 px-5 sm:px-6">
        {/* Brand Wordmark */}
        <a
          href="#home"
          onClick={() => handleNavClick('home')}
          aria-label={`${PERSONAL_INFO.fullName} — Home`}
          className="font-display inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border text-lg font-bold tracking-tight transition-colors duration-150 hover:border-[var(--accent-primary)]"
          style={{
            backgroundColor: 'var(--bg-card)',
            borderColor: 'var(--accent-border)',
            color: 'var(--text-primary)',
          }}
        >
          {PERSONAL_INFO.navLogo}
        </a>

        {/* Desktop Navigation */}
        <nav
          className="hidden min-w-0 items-center gap-4 xl:flex"
          aria-label="Primary navigation"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => handleNavClick(item.id)}
                className={`nav-underline shrink-0 whitespace-nowrap text-sm font-medium transition-colors duration-150 ${
                  isActive ? 'is-active' : ''
                }`}
                style={{
                  color: isActive ? 'var(--text-primary)' : 'var(--text-muted)',
                }}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Right Controls: 10-Theme Selector + Mobile Hamburger */}
        <div className="flex shrink-0 items-center gap-2.5">
          <ThemeSelector
            currentThemeId={themeId}
            onSelectTheme={onSelectTheme}
          />

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border transition-colors duration-150 xl:hidden"
            style={{
              backgroundColor: 'var(--bg-card)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-primary)',
            }}
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Hamburger Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-navigation-drawer"
          aria-label="Mobile navigation"
          className="border-t px-5 py-4 xl:hidden"
          style={{
            backgroundColor: 'var(--bg-canvas)',
            borderColor: 'var(--border-subtle)',
          }}
        >
          <ul className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={() => handleNavClick(item.id)}
                    className="flex min-h-[44px] items-center rounded-lg px-3 py-2 text-sm font-medium transition-colors"
                    style={{
                      backgroundColor: isActive ? 'var(--accent-soft)' : 'transparent',
                      color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
                    }}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
