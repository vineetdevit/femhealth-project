import { useState } from 'react';
import { CheckCircle2, Circle, Moon } from 'lucide-react';
import { CYCLE_PHASES, CYCLE_SIGNALS } from '../data/femhealthData';

export function CycleExplorer() {
  const [activePhaseId, setActivePhaseId] = useState(CYCLE_PHASES[0].id);
  const [checkedSignals, setCheckedSignals] = useState<string[]>([
    CYCLE_SIGNALS[0],
  ]);

  const activePhase =
    CYCLE_PHASES.find((phase) => phase.id === activePhaseId) ?? CYCLE_PHASES[0];

  function toggleSignal(signal: string) {
    setCheckedSignals((prev) =>
      prev.includes(signal) ? prev.filter((item) => item !== signal) : [...prev, signal]
    );
  }

  return (
    <section id="cycle-explorer" className="section-pad">
      <div className="container">
        <div style={{ marginBottom: '2.25rem' }}>
          <span className="eyebrow-pill">
            <Moon size={13} />
            Beyond Your Period • Know Your Cycle
          </span>
          <h2 className="section-heading">
            Your cycle is one of your body’s <em>most important health signals.</em>
          </h2>
          <p className="section-lead">
            Understanding your cycle isn’t about forcing yourself to live by a rigid
            cycle-syncing routine. It is about becoming more aware of your body, recognising
            patterns, and understanding what it might be communicating.
          </p>
        </div>

        <div className="cycle-grid">
          <div>
            <div className="cycle-tabs" role="tablist" aria-label="Menstrual cycle phases">
              {CYCLE_PHASES.map((phase) => (
                <button
                  key={phase.id}
                  type="button"
                  role="tab"
                  aria-selected={phase.id === activePhase.id}
                  className={`cycle-tab ${phase.id === activePhase.id ? 'is-active' : ''}`}
                  onClick={() => setActivePhaseId(phase.id)}
                >
                  <span className="cycle-tab__phase">{phase.name}</span>
                  <span className="cycle-tab__days">{phase.daySpan}</span>
                </button>
              ))}
            </div>

            <article className="cycle-detail-card">
              <span className="eyebrow-pill eyebrow-pill--soft">{activePhase.daySpan}</span>
              <h3
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '1.65rem',
                  color: 'var(--crimson)',
                  margin: '0.85rem 0 0.5rem',
                }}
              >
                {activePhase.name} Phase — {activePhase.headline}
              </h3>
              <p style={{ color: 'var(--taupe)', margin: 0 }}>{activePhase.physiology}</p>

              <div className="cycle-detail__meta">
                <div className="cycle-meta-box">
                  <h4>Patterns to Notice</h4>
                  <p>{activePhase.signalsToNotice}</p>
                </div>
                <div className="cycle-meta-box">
                  <h4>Gentle Nourishment</h4>
                  <p>{activePhase.gentleNourishment}</p>
                </div>
              </div>

              <div
                style={{
                  marginTop: '1rem',
                  background: 'var(--bg-blush-soft)',
                  border: '1px solid var(--border-blush)',
                  borderRadius: 'var(--radius-sm)',
                  padding: '0.95rem 1.1rem',
                  fontSize: '0.92rem',
                }}
              >
                <strong style={{ color: 'var(--crimson-dark)' }}>Mind &amp; Lifestyle Note: </strong>
                {activePhase.mindBodyNote}
              </div>
            </article>
          </div>

          <aside className="signals-card">
            <img
              src="/images/cycle-collage.jpg"
              alt="Botanical and lunar cycle phases torn paper editorial collage in cream, blush, and crimson"
              className="signals-card__art"
            />
            <div className="signals-card__body">
              <h3
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '1.35rem',
                  color: 'var(--crimson)',
                  margin: '0 0 0.35rem',
                }}
              >
                5 Habits Beyond Period Dates
              </h3>
              <p style={{ fontSize: '0.88rem', color: 'var(--taupe)', margin: '0 0 1rem' }}>
                From our Instagram educational series — tap to check off the cues you want to
                observe this month ({checkedSignals.length}/{CYCLE_SIGNALS.length} selected):
              </p>

              <div>
                {CYCLE_SIGNALS.map((signal) => {
                  const isChecked = checkedSignals.includes(signal);
                  return (
                    <button
                      key={signal}
                      type="button"
                      aria-pressed={isChecked}
                      className={`signal-check ${isChecked ? 'is-checked' : ''}`}
                      onClick={() => toggleSignal(signal)}
                    >
                      {isChecked ? (
                        <CheckCircle2
                          size={18}
                          style={{ color: 'var(--sage)', flexShrink: 0, marginTop: '2px' }}
                        />
                      ) : (
                        <Circle
                          size={18}
                          style={{ color: 'var(--taupe-light)', flexShrink: 0, marginTop: '2px' }}
                        />
                      )}
                      <span style={{ fontSize: '0.88rem', color: 'var(--espresso)' }}>
                        {signal}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
