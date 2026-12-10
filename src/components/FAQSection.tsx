import { useState } from 'react';
import { ChevronDown, ChevronUp, Mail } from 'lucide-react';
import { BRAND, FAQS } from '../data/femhealthData';

interface FAQSectionProps {
  onOpenBooking: (defaultProgram?: string) => void;
}

export function FAQSection({ onOpenBooking }: FAQSectionProps) {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section id="faq" className="section-pad faq-section">
      <div className="container">
        <div className="faq-layout">
          <div>
            <span className="eyebrow-pill">Common Questions</span>
            <h2 className="section-heading">
              Clarity before <em>you begin</em>
            </h2>
            <p className="section-lead" style={{ marginBottom: '1.5rem' }}>
              Everything we do is built to reduce anxiety around food, hormones, and
              health—never add to it. Have a specific question?
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => onOpenBooking('1:1 Support')}
              >
                Ask &amp; Book Discovery Call
              </button>
              <a
                href={`mailto:${BRAND.email}`}
                className="btn btn-secondary btn-sm"
              >
                <Mail size={15} />
                {BRAND.email}
              </a>
            </div>
          </div>

          <div className="faq-list">
            {FAQS.map((item, index) => {
              const isOpen = openIndex === index;
              return (
                <div key={item.question} className="faq-item">
                  <button
                    type="button"
                    className="faq-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  >
                    <span>{item.question}</span>
                    {isOpen ? <ChevronUp size={19} /> : <ChevronDown size={19} />}
                  </button>
                  {isOpen && <div className="faq-body">{item.answer}</div>}
                </div>
              );
            })}
          </div>
        </div>

        <div className="cta-banner" style={{ marginTop: '4.5rem' }}>
          <div>
            <span
              className="eyebrow-pill"
              style={{ background: 'rgba(252, 249, 245, 0.18)', color: 'var(--bg-card)' }}
            >
              Resources + Programmes Launching Soon
            </span>
            <h2 className="cta-banner__title">
              Ready for nutrition &amp; women’s health support that feels human?
            </h2>
            <p className="cta-banner__sub">
              Reserve your spot for 1:1 support inquiries, ‘The Embodied Reset’, or upcoming
              workshops and support groups.
            </p>
          </div>
          <div className="cta-banner__actions">
            <button
              type="button"
              className="btn btn-cream"
              onClick={() => onOpenBooking("'The Embodied Reset'")}
            >
              Join Waitlist / Book Call
            </button>
            <a
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline-cream"
            >
              Follow {BRAND.handle}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
