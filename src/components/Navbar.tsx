import { useState } from 'react';
import { Menu, X, Calendar, Compass } from 'lucide-react';
import { BRAND } from '../data/femhealthData';

interface NavbarProps {
  onOpenBooking: (defaultProgram?: string) => void;
}

const NAV_LINKS = [
  { label: 'Philosophy', href: '#philosophy' },
  { label: 'Programs', href: '#programs' },
  { label: 'Know Your Cycle', href: '#cycle-explorer' },
  { label: 'The Team', href: '#team' },
  { label: 'Journal', href: '#journal' },
  { label: 'FAQ', href: '#faq' },
];

export function Navbar({ onOpenBooking }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <a href="#top" className="brand-seal" aria-label={BRAND.name}>
          <span className="brand-seal__circle" aria-hidden="true">
            <span>The</span>
            <span>FemHealth</span>
            <span>Project</span>
          </span>
          <span className="brand-seal__text">
            <span className="brand-seal__name">{BRAND.name}</span>
            <span className="brand-seal__handle">{BRAND.handle}</span>
          </span>
        </a>

        <nav aria-label="Primary navigation">
          <ul className="navbar__links">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="navbar__actions">
          <a href="#care-finder" className="btn btn-secondary btn-sm">
            <Compass size={15} />
            Find Your Fit
          </a>
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={() => onOpenBooking('1:1 Support')}
          >
            <Calendar size={15} />
            Book Consultation
          </button>
        </div>

        <button
          type="button"
          className="navbar__menu-btn"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <div className={`mobile-drawer ${mobileOpen ? 'is-open' : ''}`}>
        <ul className="mobile-drawer__list">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a href={link.href} onClick={() => setMobileOpen(false)}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
          <a
            href="#care-finder"
            className="btn btn-secondary btn-sm"
            onClick={() => setMobileOpen(false)}
          >
            <Compass size={15} />
            Find Your Care Path
          </a>
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={() => {
              setMobileOpen(false);
              onOpenBooking('1:1 Support');
            }}
          >
            <Calendar size={15} />
            Book Consultation
          </button>
        </div>
      </div>
    </header>
  );
}
