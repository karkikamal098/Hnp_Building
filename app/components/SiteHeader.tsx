import {useEffect, useRef, useState} from 'react';
import {Link, NavLink, useLocation} from 'react-router';
import logo from '~/assets/hp-logo.png';
import {MAIN_NAV, QUOTE_URL, CONTACT, type NavItem} from '~/lib/navigation';

export function SiteHeader() {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const location = useLocation();
  const headerRef = useRef<HTMLElement>(null);

  // Any navigation closes both the mega menu and the mobile drawer, otherwise
  // they persist across the client-side route change.
  useEffect(() => {
    setOpenMenu(null);
    setDrawerOpen(false);
  }, [location.pathname]);

  // Lock body scroll while the drawer covers the viewport.
  useEffect(() => {
    document.body.style.overflow = drawerOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [drawerOpen]);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== 'Escape') return;
      setOpenMenu(null);
      setDrawerOpen(false);
    }
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, []);

  // Publish the real header height so full-height heroes and the drawer can
  // size against it instead of hard-coding a guess.
  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;
    const setHeight = () =>
      document.documentElement.style.setProperty(
        '--header-height',
        `${el.offsetHeight}px`,
      );
    setHeight();
    const observer = new ResizeObserver(setHeight);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <header className="site-header" ref={headerRef}>
      <div className="site-header__bar">
        <button
          type="button"
          className="site-header__burger"
          aria-expanded={drawerOpen}
          aria-controls="site-drawer"
          aria-label={drawerOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setDrawerOpen((open) => !open)}
        >
          <span className={`burger-box${drawerOpen ? ' is-open' : ''}`} aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
        </button>

        <Link to="/" className="site-header__logo" aria-label="H&P Building — home">
          <img src={logo} alt="H&P Building" width={1024} height={523} />
        </Link>

        <nav className="site-header__nav" aria-label="Main">
          <ul className="site-header__list">
            {MAIN_NAV.map((item) => (
              <NavItemDesktop
                key={item.label}
                item={item}
                isOpen={openMenu === item.label}
                onOpen={() => setOpenMenu(item.label)}
                onClose={() => setOpenMenu(null)}
              />
            ))}
          </ul>
        </nav>

        <div className="site-header__utils">
          <a href={CONTACT.phoneHref} className="site-header__phone mono">
            {CONTACT.phone}
          </a>
          <Link to="/search" className="site-header__icon" aria-label="Search">
            <SearchIcon />
          </Link>
          <Link to={QUOTE_URL} className="btn btn--brass site-header__quote">
            Request a quote
          </Link>
        </div>
      </div>

      <div
        id="site-drawer"
        className={`site-drawer${drawerOpen ? ' is-open' : ''}`}
        hidden={!drawerOpen}
      >
        <nav aria-label="Mobile">
          <ul className="site-drawer__list">
            {MAIN_NAV.map((item) => (
              <li key={item.label} className="site-drawer__item">
                {item.children ? (
                  <details>
                    <summary className="site-drawer__link mono">
                      {item.label}
                      <Chevron />
                    </summary>
                    <ul className="site-drawer__sub">
                      {item.children.map((child) => (
                        <li key={child.to}>
                          <Link to={child.to} className="site-drawer__sublink">
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </details>
                ) : (
                  <Link to={item.to} className="site-drawer__link mono">
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>

          <Link to={QUOTE_URL} className="btn btn--brass site-drawer__cta">
            Request a quote
          </Link>

          <a href={CONTACT.phoneHref} className="site-drawer__phone mono">
            {CONTACT.phone}
          </a>
        </nav>
      </div>
    </header>
  );
}

function NavItemDesktop({
  item,
  isOpen,
  onOpen,
  onClose,
}: {
  item: NavItem;
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
}) {
  const hasMenu = Boolean(item.children?.length);

  return (
    <li
      className={`site-header__item${hasMenu ? ' has-menu' : ''}`}
      onMouseEnter={hasMenu ? onOpen : undefined}
      onMouseLeave={hasMenu ? onClose : undefined}
      // Focus moving anywhere inside opens the panel, so the menu is reachable
      // by keyboard without needing a click target.
      onFocus={hasMenu ? onOpen : undefined}
      onBlur={
        hasMenu
          ? (event) => {
              if (!event.currentTarget.contains(event.relatedTarget as Node)) {
                onClose();
              }
            }
          : undefined
      }
    >
      <NavLink
        to={item.to}
        className={({isActive}) =>
          `site-header__link mono${isActive ? ' is-active' : ''}`
        }
        aria-expanded={hasMenu ? isOpen : undefined}
      >
        {item.label}
        {hasMenu ? <Chevron /> : null}
      </NavLink>

      {hasMenu ? (
        <div className={`mega${isOpen ? ' is-open' : ''}`}>
          <div className="mega__inner">
            <div className="mega__head">
              <p className="mega__title mono">{item.label}</p>
              {item.note ? <p className="mega__note">{item.note}</p> : null}
              <Link to={item.to} className="mega__all mono">
                View all
              </Link>
            </div>
            <ul className="mega__list">
              {item.children!.map((child, index) => (
                <li key={child.to}>
                  <Link to={child.to} className="mega__link">
                    <span className="mega__index mono">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span>{child.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      ) : null}
    </li>
  );
}

function Chevron() {
  return <span className="chev" aria-hidden="true" />;
}

function SearchIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      width="18"
      height="18"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="9" cy="9" r="6" />
      <path d="M13.5 13.5 18 18" strokeLinecap="square" />
    </svg>
  );
}
