'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import { Container, NewTabLink } from './ui';

const links = [
  ['experience', 'Experience'],
  ['projects', 'Projects'],
  ['skills', 'Skills'],
  ['about', 'About'],
  ['contact', 'Contact'],
];

export default function Navbar({ name }) {
  const pathname = usePathname();
  const [activeSection, setActiveSection] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const header = useRef(null);
  const menuButton = useRef(null);

  useEffect(() => {
    if (pathname !== '/') return;
    const sections = links.map(([id]) => document.getElementById(id)).filter(Boolean);
    let frame = 0;

    function update() {
      const boundary = (header.current?.offsetHeight ?? 0) + 36;
      const visible = sections.findLast(section => section.getBoundingClientRect().top <= boundary);
      const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      setActiveSection(atBottom ? 'contact' : visible?.id ?? '');
    }

    function scheduleUpdate() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    }

    update();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);
    window.addEventListener('hashchange', scheduleUpdate);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      window.removeEventListener('hashchange', scheduleUpdate);
    };
  }, [pathname]);

  function handleEscape(event) {
    if (event.key === 'Escape' && menuOpen) {
      setMenuOpen(false);
      menuButton.current?.focus();
    }
  }

  return (
    <header className="site-header" ref={header} onKeyDown={handleEscape}>
      <Container className="navbar">
        <NewTabLink href="/" className="brand" onClick={() => setMenuOpen(false)}><span aria-hidden="true">KV</span>{name}</NewTabLink>
        <div className="nav-controls">
          <button
            type="button"
            className="icon-button menu-toggle"
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMenuOpen(!menuOpen)}
            ref={menuButton}
          >
            {menuOpen ? <X aria-hidden="true" size={20} /> : <Menu aria-hidden="true" size={20} />}
          </button>
          <ThemeToggle />
        </div>
        <nav id="primary-navigation" className={menuOpen ? 'navigation is-open' : 'navigation'} aria-label="Primary">
          <ul role="list">
            {links.map(([id, label]) => {
              const current = pathname === '/' ? activeSection === id : pathname.startsWith(`/${id}`);
              const href = pathname === '/' ? `#${id}` : `/#${id}`;
              return (
                <li key={id}>
                  <NewTabLink href={href} onClick={() => setMenuOpen(false)} aria-current={current ? 'location' : undefined}>{label}</NewTabLink>
                </li>
              );
            })}
          </ul>
        </nav>
      </Container>
    </header>
  );
}
