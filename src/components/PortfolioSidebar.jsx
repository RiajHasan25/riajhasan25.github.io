import { useEffect, useState } from 'react';
import {
  Award,
  BookOpen,
  Briefcase,
  Code,
  FileText,
  FolderKanban,
  GraduationCap,
  Home,
  Menu,
  Moon,
  Sun,
  UserRound,
  Users,
  X,
} from 'lucide-react';

import { FaGithub, FaLinkedin } from 'react-icons/fa';

const NAV_ICONS = {
  about: UserRound,
  experience: Briefcase,
  skills: Code,
  projects: FolderKanban,
  education: GraduationCap,
  publications: BookOpen,
  honors: Award,
  references: Users,
  resume: FileText,
  contact: Home,
};

const SOCIAL_ICONS = {
  github: FaGithub,
  linkedin: FaLinkedin,
  leetcode: Code,
  hackerrank: Code,
};

/**
 * React island for the controls that need browser-side interaction:
 * mobile navigation, current-section highlighting, and theme switching.
 */
export default function PortfolioSidebar({ profile, navItems, socialLinks }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [activeSection, setActiveSection] = useState('about');

  // Read the saved theme after hydration so the server-rendered markup stays stable.
  useEffect(() => {
    const savedTheme = window.localStorage.getItem('portfolio-theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const shouldUseDark = savedTheme ? savedTheme === 'dark' : prefersDark;

    document.documentElement.classList.toggle('dark', shouldUseDark);
    setIsDarkMode(shouldUseDark);
  }, []);

  // Highlight the navigation item for the section currently in the viewport.
  useEffect(() => {
    const sectionElements = navItems
      .map((item) => document.getElementById(item.id))
      .filter(Boolean);

    if (!('IntersectionObserver' in window) || sectionElements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visibleEntry) setActiveSection(visibleEntry.target.id);
      },
      { rootMargin: '-18% 0px -65% 0px', threshold: [0, 0.15, 0.4] },
    );

    sectionElements.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [navItems]);

  // Close the mobile menu when Escape is pressed.
  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === 'Escape') setIsMenuOpen(false);
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  function toggleTheme() {
    const nextMode = !isDarkMode;
    document.documentElement.classList.toggle('dark', nextMode);
    window.localStorage.setItem('portfolio-theme', nextMode ? 'dark' : 'light');
    setIsDarkMode(nextMode);
  }

  return (
    <>
      {/* Mobile-only trigger and backdrop for the off-canvas navigation. */}
      <button
        type="button"
        className="sidebar-open-button"
        aria-label="Open navigation menu"
        aria-controls="portfolio-navigation"
        aria-expanded={isMenuOpen}
        onClick={() => setIsMenuOpen(true)}
      >
        <Menu size={21} aria-hidden="true" />
      </button>

      <button
        type="button"
        className={`sidebar-scrim${isMenuOpen ? ' is-visible' : ''}`}
        aria-label="Close navigation menu"
        tabIndex={isMenuOpen ? 0 : -1}
        onClick={() => setIsMenuOpen(false)}
      />

      {/* Sidebar remains in the desktop grid and becomes an off-canvas panel on small screens. */}
      <aside
        id="portfolio-navigation"
        className={`portfolio-sidebar${isMenuOpen ? ' is-open' : ''}`}
        aria-label="Portfolio navigation"
      >
        <div className="sidebar-topline">
          <a className="sidebar-brand" href="#top" onClick={() => setIsMenuOpen(false)}>
            <span className="sidebar-brand-mark">{profile.initials}</span>
            <span className="sidebar-brand-name">{profile.shortName}</span>
          </a>
          <button
            type="button"
            className="sidebar-close-button"
            aria-label="Close navigation menu"
            onClick={() => setIsMenuOpen(false)}
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <div className="sidebar-profile">
          <img className="sidebar-avatar" src={profile.photo} alt={`${profile.name} profile`} />
          <h2>{profile.name}</h2>
          <p>{profile.role}</p>
          <span className="sidebar-location">{profile.location}</span>
        </div>

        <div className="sidebar-socials" aria-label="Social profiles">
          {socialLinks.map((link) => {
            const Icon = SOCIAL_ICONS[link.icon] || Code;
            return (
              <a
                key={link.label}
                className="sidebar-social-link"
                href={link.href}
                target="_blank"
                rel="noreferrer"
                aria-label={`Open ${link.label} profile`}
                title={link.label}
              >
                <Icon size={17} aria-hidden="true" />
              </a>
            );
          })}
        </div>

        <div className="sidebar-divider" />

        <nav className="sidebar-navigation" aria-label="Main sections">
          <p className="sidebar-label">Explore</p>
          <ul>
            {navItems.map((item) => {
              const Icon = NAV_ICONS[item.id] || Home;
              const isActive = activeSection === item.id;

              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={`sidebar-nav-link${isActive ? ' is-active' : ''}`}
                    aria-current={isActive ? 'location' : undefined}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <Icon size={17} aria-hidden="true" />
                    <span>{item.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="sidebar-bottom">
          <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={`Switch to ${isDarkMode ? 'light' : 'dark'} mode`}
            aria-pressed={isDarkMode}
          >
            <span className="theme-toggle-label">
              {isDarkMode ? <Sun size={17} aria-hidden="true" /> : <Moon size={17} aria-hidden="true" />}
              {isDarkMode ? 'Light mode' : 'Dark mode'}
            </span>
            <span className={`theme-switch${isDarkMode ? ' is-on' : ''}`} aria-hidden="true">
              <span />
            </span>
          </button>
          <p className="sidebar-copyright">© {new Date().getFullYear()} {profile.shortName}</p>
        </div>
      </aside>
    </>
  );
}
