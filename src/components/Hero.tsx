import { ArrowRight, Sparkles, Calendar } from 'lucide-react';
import { BRAND } from '../data/femhealthData';

interface HeroProps {
  onOpenBooking: (defaultProgram?: string) => void;
}

export function Hero({ onOpenBooking }: HeroProps) {
  return (
    <section id="top" className="hero">
      <div className="container hero__grid">
        <div>
          <span className="eyebrow-pill">
            <Sparkles size={13} />
            For Women, By Women • Every Season of Life
          </span>

          <h1 className="hero__title">
            Holistic nutrition &amp; women’s health,{' '}
            <span className="hero__underline">without the shame.</span>
          </h1>

          <p className="hero__subtitle">
            {BRAND.bioTagline}. We bridge clinical nutrition, counseling psychology, and
            women’s health research to help you feel well, live well, and age well—beyond
            quick fixes and the number on the scale.
          </p>

          <div className="hero__ctas">
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => onOpenBooking('1:1 Support')}
            >
              <Calendar size={17} />
              Book a 1:1 Discovery Call
            </button>
            <a href="#programs" className="btn btn-secondary">
              Explore Programmes
              <ArrowRight size={17} />
            </a>
          </div>

          <div className="hero__pillars" aria-label="Core pillars">
            {BRAND.pillars.map((pillar) => (
              <div key={pillar.label} className="hero__pillar">
                <span className="hero__pillar-label">{pillar.label}</span>
                <span className="hero__pillar-sub">{pillar.sub}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="hero__visual">
          <div className="hero__collage-bg" aria-hidden="true" />
          <div className="hero__frame">
            <img
              src="/images/hero-nutrition.jpg"
              alt="Fresh figs, pomegranate, herbal tea, almonds, and whole grains arranged on natural cream linen"
              className="hero__image"
            />
            <div className="hero__caption-bar">
              <span className="hero__caption-title">
                “Care beyond the number on the scale.”
              </span>
              <span className="hero__caption-tag">Nutrition + Mind + Science</span>
            </div>
          </div>

          <aside className="hero__floating-note" aria-label="Founder perspective">
            <p className="hero__floating-quote">
              “Wellness should make your life better, not give you 20 new things to worry about.”
            </p>
            <span className="hero__floating-meta">Kritika Khurana • Clinical Nutritionist</span>
          </aside>
        </div>
      </div>
    </section>
  );
}
