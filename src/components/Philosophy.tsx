import { Check, Minus } from 'lucide-react';
import { PHILOSOPHY_CONTRAST } from '../data/femhealthData';

export function Philosophy() {
  return (
    <section id="philosophy" className="section-pad philosophy">
      <div className="container">
        <div className="philosophy__top">
          <div>
            <span className="eyebrow-pill">Why We’re Building This</span>
            <h2 className="section-heading">
              Women’s health is more than periods or <em>the number on the scale.</em>
            </h2>
            <p className="section-lead" style={{ marginBottom: '1.2rem' }}>
              So many women are left navigating confusing symptoms alone—surrounded by
              fear-mongering reels, conflicting nutrition advice, and unanswered questions.
            </p>
            <p className="section-lead">
              We are building a calmer, human space where hormones, nutrition, mental health,
              metabolism, fertility, movement, and menopause are discussed with curiosity,
              compassion, and clinical clarity.
            </p>
          </div>

          <div className="philosophy__photo-card">
            <img
              src="/images/lifestyle-ritual.jpg"
              alt="Woman sitting peacefully in natural sunlit room with herbal tea and a journal"
              className="philosophy__photo"
            />
            <div className="philosophy__photo-badge">
              Bridging research &amp; real life 🌱
            </div>
          </div>
        </div>

        <div className="contrast-grid">
          <div className="contrast-card contrast-card--noise">
            <h3 className="contrast-card__title">What women are constantly told</h3>
            <ul className="contrast-list">
              {PHILOSOPHY_CONTRAST.noiseList.map((item) => (
                <li key={item} className="contrast-list__item">
                  <Minus size={18} style={{ flexShrink: 0, marginTop: '3px' }} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="contrast-card contrast-card--femhealth">
            <h3 className="contrast-card__title">What FemHealth Project makes space for</h3>
            <ul className="contrast-list">
              {PHILOSOPHY_CONTRAST.femHealthList.map((item) => (
                <li key={item} className="contrast-list__item">
                  <Check
                    size={18}
                    style={{ color: 'var(--crimson)', flexShrink: 0, marginTop: '3px' }}
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="quote-ribbon">
          <p className="quote-ribbon__text">
            “We’re building something we wish existed—helping women feel well, live well,
            and age well across every season of womanhood.”
          </p>
          <span className="quote-ribbon__author">The FemHealth Project Collective</span>
        </div>
      </div>
    </section>
  );
}
