import { useEffect, useRef, useState } from 'react';
import { profile } from '../../data/resume';
import { useLanguage } from '../../i18n/context';
import { useActiveSection } from '../../hooks/useActiveSection';
import { Icon } from '../ui/Icon';
import styles from './SiteHeader.module.css';

const NAV_SECTIONS = ['about', 'story', 'projects', 'skills', 'experience', 'education', 'writing', 'contact'] as const;

export function SiteHeader() {
  const { t, language, toggleLanguage } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection(NAV_SECTIONS);
  const progress = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);
      const room = document.documentElement.scrollHeight - window.innerHeight;
      const amount = room > 0 ? Math.min(Math.max(window.scrollY / room, 0), 1) : 0;
      if (progress.current) progress.current.style.transform = `scaleX(${amount})`;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  const otherLanguage = language === 'en' ? 'ar' : 'en';

  return (
    <header className={styles.header} data-scrolled={scrolled || menuOpen}>
      <div ref={progress} className={styles.progress} aria-hidden="true" />
      <div className={styles.bar}>
        <a href="#top" className={styles.wordmark} onClick={() => setMenuOpen(false)}>
          <svg className={styles.mark} viewBox="0 0 64 64" aria-hidden="true" focusable="false">
            <path
              d="M10 46V18l14 17 14-17v28M38 18l16 28V18"
              fill="none"
              stroke="currentColor"
              strokeWidth="5.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path d="M10 55h44" stroke="var(--saffron, #f2b544)" strokeWidth="3.4" strokeLinecap="round" />
          </svg>
          <span className={styles.wordText}>{profile.name[language]}</span>
        </a>

        <nav aria-label={t.a11y.primaryNav} className={styles.nav} data-open={menuOpen}>
          <ul id="primary-nav" className={styles.links}>
            {NAV_SECTIONS.map((id) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className={styles.link}
                  aria-current={active === id ? 'location' : undefined}
                  onClick={() => setMenuOpen(false)}
                >
                  {t.nav[id]}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.tools}>
          <button type="button" className={styles.language} onClick={toggleLanguage} aria-label={t.a11y.switchLanguage}>
            <span lang={otherLanguage}>{t.languageToggle}</span>
          </button>
          <button
            type="button"
            className={styles.menuButton}
            aria-expanded={menuOpen}
            aria-controls="primary-nav"
            aria-label={menuOpen ? t.a11y.closeMenu : t.a11y.openMenu}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <Icon name={menuOpen ? 'close' : 'menu'} size={22} />
          </button>
        </div>
      </div>
    </header>
  );
}
