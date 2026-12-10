import { BRAND } from '../data/femhealthData';

export function PillarsMarquee() {
  return (
    <section className="dimensions-band" aria-label="Connected dimensions of women's health">
      <div className="container dimensions-band__inner">
        <span className="dimensions-band__label">Connected Care Across</span>
        <div className="dimensions-band__items">
          {BRAND.connectedDimensions.map((item, idx) => (
            <span key={item} style={{ display: 'inline-flex', alignItems: 'center', gap: '1.1rem' }}>
              <span>{item}</span>
              {idx < BRAND.connectedDimensions.length - 1 && (
                <span className="dimensions-band__dot" aria-hidden="true">
                  ✦
                </span>
              )}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
