import { Instagram, Mail } from 'lucide-react';
import { BRAND } from '../data/femhealthData';

interface FooterProps {
  onOpenBooking: (defaultProgram?: string) => void;
}

export function Footer({ onOpenBooking }: FooterProps) {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', marginBottom: '1rem' }}>
              <span className="brand-seal__circle" aria-hidden="true">
                <span>The</span>
                <span>FemHealth</span>
                <span>Project</span>
              </span>
              <div>
                <div
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: '1.2rem',
                    fontWeight: 700,
                    color: '#FCF9F5',
                  }}
                >
                  {BRAND.name}
                </div>
                <div style={{ fontSize: '0.8rem', color: 'var(--blush)' }}>{BRAND.handle}</div>
              </div>
            </div>
            <p style={{ fontSize: '0.9rem', opacity: 0.85, maxWidth: '38ch', margin: 0 }}>
              {BRAND.bioTagline}. Nutrition • Mind • Lifestyle • Longevity. Built with curiosity,
              compassion, and evidence—for women, by women.
            </p>
          </div>

          <div>
            <h4 className="footer__title">Explore</h4>
            <ul className="footer__links">
              <li>
                <a href="#philosophy">Our Philosophy</a>
              </li>
              <li>
                <a href="#programs">What to Expect</a>
              </li>
              <li>
                <a href="#care-finder">Care Path Finder</a>
              </li>
              <li>
                <a href="#cycle-explorer">Know Your Cycle</a>
              </li>
              <li>
                <a href="#team">Meet the Team</a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="footer__title">Offerings</h4>
            <ul className="footer__links">
              <li>
                <button
                  type="button"
                  onClick={() => onOpenBooking('1:1 Support')}
                  style={{
                    background: 'none',
                    border: 'none',
                    padding: 0,
                    color: 'inherit',
                    cursor: 'pointer',
                    opacity: 0.84,
                  }}
                >
                  1:1 Nutrition &amp; Wellbeing
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenBooking("'The Embodied Reset'")}
                  style={{
                    background: 'none',
                    border: 'none',
                    padding: 0,
                    color: 'inherit',
                    cursor: 'pointer',
                    opacity: 0.84,
                  }}
                >
                  ‘The Embodied Reset’
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenBooking("'The Woman Within'")}
                  style={{
                    background: 'none',
                    border: 'none',
                    padding: 0,
                    color: 'inherit',
                    cursor: 'pointer',
                    opacity: 0.84,
                  }}
                >
                  ‘The Woman Within’ Workshops
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenBooking('Life Stage & Health Support Groups')}
                  style={{
                    background: 'none',
                    border: 'none',
                    padding: 0,
                    color: 'inherit',
                    cursor: 'pointer',
                    opacity: 0.84,
                  }}
                >
                  Life Stage Support Groups
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="footer__title">Connect</h4>
            <ul className="footer__links">
              <li>
                <a
                  href={`mailto:${BRAND.email}`}
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}
                >
                  <Mail size={15} />
                  {BRAND.email}
                </a>
              </li>
              <li>
                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}
                >
                  <Instagram size={15} />
                  {BRAND.handle}
                </a>
              </li>
            </ul>
            <p style={{ fontSize: '0.77rem', opacity: 0.68, marginTop: '1rem' }}>
              Educational disclaimer: Content on this website supports health literacy and
              nutrition guidance and does not replace individualized medical diagnosis or
              emergency physician care.
            </p>
          </div>
        </div>

        <div className="footer__bottom">
          <span>© 2026 {BRAND.name}. Inspired by &amp; grounded in {BRAND.handle}.</span>
          <span>Nutrition • Mind • Lifestyle • Longevity</span>
        </div>
      </div>
    </footer>
  );
}
