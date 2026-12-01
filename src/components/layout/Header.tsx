import { useEffect, useRef, useState } from 'react';
import { mainNav } from '../../data/navigation';
import { usePathname, navigate, isActivePath } from '../../utils/router';
import { Logo } from '../ui/Logo';
import {
  IconHome,
  IconAbout,
  IconTiles,
  IconGallery,
  IconProcess,
  IconContact,
  IconChevronDown,
  IconMenu,
  IconClose,
  IconArrowRight,
} from '../ui/Icons';

const iconFor: Record<string, React.FC<{ size?: number }>> = {
  home: IconHome,
  about: IconAbout,
  tiles: IconTiles,
  gallery: IconGallery,
  process: IconProcess,
  contact: IconContact,
};

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setDropdownOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
      closeBtnRef.current?.focus();
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        setDropdownOpen(false);
        menuBtnRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const go = (href: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    navigate(href);
  };

  return (
    <>
      <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="header-inner">
          <Logo />

          <nav className="desktop-nav" aria-label="Main">
            {mainNav.map((item) => {
              const Icon = item.icon ? iconFor[item.icon] : null;
              if (item.children) {
                return (
                  <div
                    key={item.href}
                    className={`nav-dropdown ${dropdownOpen ? 'is-open' : ''}`}
                    ref={dropdownRef}
                    onMouseEnter={() => setDropdownOpen(true)}
                    onMouseLeave={() => setDropdownOpen(false)}
                  >
                    <button
                      type="button"
                      className={`nav-link ${isActivePath(pathname, item.href) ? 'is-active' : ''}`}
                      aria-expanded={dropdownOpen}
                      aria-haspopup="true"
                      onClick={() => setDropdownOpen((v) => !v)}
                    >
                      {Icon && <Icon size={16} />}
                      {item.label}
                      <IconChevronDown size={14} />
                    </button>
                    <div className="nav-dropdown-menu" role="menu">
                      {item.children.map((child) => (
                        <a
                          key={child.href}
                          href={child.href}
                          role="menuitem"
                          onClick={go(child.href)}
                        >
                          {child.label}
                        </a>
                      ))}
                    </div>
                  </div>
                );
              }
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={`nav-link ${isActivePath(pathname, item.href) ? 'is-active' : ''}`}
                  onClick={go(item.href)}
                >
                  {Icon && <Icon size={16} />}
                  {item.label}
                </a>
              );
            })}
          </nav>

          <a href="/contact" className="btn btn-primary header-cta btn-sm" onClick={go('/contact')}>
            Get a Quote
            <IconArrowRight size={16} />
          </a>

          <button
            ref={menuBtnRef}
            type="button"
            className="menu-toggle"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? <IconClose size={22} /> : <IconMenu size={22} />}
          </button>
        </div>
      </header>

      
      <div
        className={`mobile-menu-overlay ${menuOpen ? 'is-open' : ''}`}
        onClick={() => setMenuOpen(false)}
        aria-hidden={!menuOpen}
      />
      <div
        className={`mobile-menu ${menuOpen ? 'is-open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        hidden={!menuOpen}
      >
        <div className="mobile-menu-header">
          <Logo />
          <button
            ref={closeBtnRef}
            type="button"
            className="menu-toggle"
            aria-label="Close menu"
            onClick={() => {
              setMenuOpen(false);
              menuBtnRef.current?.focus();
            }}
          >
            <IconClose size={22} />
          </button>
        </div>
        <nav className="mobile-menu-nav" aria-label="Mobile">
          {mainNav.map((item) => {
            const Icon = item.icon ? iconFor[item.icon] : null;
            return (
              <div key={item.href}>
                <a
                  href={item.href}
                  className={isActivePath(pathname, item.href) ? 'is-active' : ''}
                  onClick={go(item.href)}
                >
                  {Icon && <Icon size={20} />}
                  {item.label}
                </a>
                {item.children && (
                  <div className="mobile-menu-sub">
                    {item.children.map((child) => (
                      <a key={child.href} href={child.href} onClick={go(child.href)}>
                        {child.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </nav>
        <div className="mobile-menu-cta">
          <a href="/contact" className="btn btn-primary" style={{ width: '100%' }} onClick={go('/contact')}>
            Get a Quote
            <IconArrowRight size={18} />
          </a>
        </div>
      </div>
    </>
  );
}
