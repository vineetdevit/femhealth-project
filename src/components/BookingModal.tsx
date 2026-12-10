import { useEffect, useState, type FormEvent } from 'react';
import { Calendar, CheckCircle2, Mail, ShieldCheck, X } from 'lucide-react';
import { BRAND, PROGRAMS } from '../data/femhealthData';

interface BookingModalProps {
  isOpen: boolean;
  initialProgram: string;
  initialNotes: string;
  onClose: () => void;
}

export function BookingModal({
  isOpen,
  initialProgram,
  initialNotes,
  onClose,
}: BookingModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [program, setProgram] = useState(initialProgram || '1:1 Support');
  const [lifeStage, setLifeStage] = useState('Cycle & Hormonal Health');
  const [preferredSlot, setPreferredSlot] = useState('Weekday Morning (IST)');
  const [notes, setNotes] = useState(initialNotes);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setProgram(initialProgram || '1:1 Support');
    setNotes(initialNotes || '');
    setSubmitted(false);
  }, [initialProgram, initialNotes, isOpen]);

  useEffect(() => {
    function onEsc(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        onClose();
      }
    }
    if (isOpen) {
      window.addEventListener('keydown', onEsc);
      return () => window.removeEventListener('keydown', onEsc);
    }
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  const mailtoSubject = encodeURIComponent(`[FemHealth Inquiry] ${program} — ${name || 'New Inquiry'}`);
  const mailtoBody = encodeURIComponent(
    `Hi The FemHealth Project team,\n\nName: ${name}\nEmail: ${email}\nOffering Interested In: ${program}\nFocus / Life Stage: ${lifeStage}\nPreferred Timing: ${preferredSlot}\n\nWhat I'd love support with:\n${notes || 'Looking forward to connecting!'}\n`
  );
  const mailtoHref = `mailto:${BRAND.email}?subject=${mailtoSubject}&body=${mailtoBody}`;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="modal-panel">
        <button
          type="button"
          className="modal-close"
          aria-label="Close booking dialog"
          onClick={onClose}
        >
          <X size={18} />
        </button>

        {!submitted ? (
          <>
            <span className="eyebrow-pill">
              <Calendar size={13} />
              Consultation &amp; Waitlist Request
            </span>
            <h2
              id="booking-modal-title"
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '1.58rem',
                color: 'var(--crimson)',
                margin: '0.6rem 0 0.25rem',
                lineHeight: 1.2,
              }}
            >
              Start a gentler conversation about your health
            </h2>
            <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--taupe)' }}>
              Share what you are navigating—whether inquiring for 1:1 Support or joining the
              priority waitlist for upcoming programmes.
            </p>

            <form className="form-grid" onSubmit={handleSubmit}>
              <div className="form-row-2">
                <div className="field">
                  <label htmlFor="booking-name">Your Name</label>
                  <input
                    id="booking-name"
                    type="text"
                    required
                    placeholder="e.g., Ananya Sharma"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
                <div className="field">
                  <label htmlFor="booking-email">Email Address</label>
                  <input
                    id="booking-email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>

              <div className="form-row-2">
                <div className="field">
                  <label htmlFor="booking-program">Offering / Interest</label>
                  <select
                    id="booking-program"
                    value={program}
                    onChange={(e) => setProgram(e.target.value)}
                  >
                    {PROGRAMS.map((p) => (
                      <option key={p.id} value={p.title}>
                        {p.title}
                      </option>
                    ))}
                    <option value="Collaborate / Join Waitlist">
                      General Waitlist &amp; Collaborations
                    </option>
                  </select>
                </div>

                <div className="field">
                  <label htmlFor="booking-stage">Primary Focus Area</label>
                  <select
                    id="booking-stage"
                    value={lifeStage}
                    onChange={(e) => setLifeStage(e.target.value)}
                  >
                    <option value="Cycle & Hormonal Health">Cycle &amp; Hormonal Health</option>
                    <option value="Clinical Nutrition & Metabolic Health">
                      Clinical Nutrition &amp; Metabolic Health
                    </option>
                    <option value="Mental Wellbeing, Stress & Sleep">
                      Mental Wellbeing, Stress &amp; Sleep
                    </option>
                    <option value="Fertility, Postpartum or Menopause">
                      Fertility, Postpartum or Menopause
                    </option>
                    <option value="Holistic Longevity & Prevention">
                      Holistic Longevity &amp; Prevention
                    </option>
                  </select>
                </div>
              </div>

              <div className="field">
                <label htmlFor="booking-slot">Preferred Discovery Call Window (for 1:1 Inquiries)</label>
                <select
                  id="booking-slot"
                  value={preferredSlot}
                  onChange={(e) => setPreferredSlot(e.target.value)}
                >
                  <option value="Weekday Morning (IST)">Weekday Morning (10 AM – 1 PM IST)</option>
                  <option value="Weekday Afternoon (IST)">
                    Weekday Afternoon (2 PM – 5 PM IST)
                  </option>
                  <option value="Weekday Evening (IST)">Weekday Evening (5 PM – 7 PM IST)</option>
                  <option value="Email updates only (Waitlist)">
                    Email updates only (Programme Waitlist)
                  </option>
                </select>
              </div>

              <div className="field">
                <label htmlFor="booking-notes">
                  Anything you’d like Kritika &amp; the team to know? (Optional)
                </label>
                <textarea
                  id="booking-notes"
                  rows={2}
                  placeholder="Share symptoms, questions, or what kind of support feels most helpful..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                />
              </div>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  fontSize: '0.8rem',
                  color: 'var(--taupe)',
                }}
              >
                <ShieldCheck size={16} style={{ color: 'var(--sage)', flexShrink: 0 }} />
                <span>
                  Non-judgmental, privacy-respecting intake. Inquiries go directly to{' '}
                  <strong>{BRAND.email}</strong>.
                </span>
              </div>

              <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                Prepare Inquiry &amp; Confirm Details
              </button>
            </form>
          </>
        ) : (
          <div style={{ textAlign: 'center', padding: '1rem 0.5rem' }}>
            <div
              style={{
                width: '56px',
                height: '56px',
                borderRadius: '50%',
                background: 'var(--sage-soft)',
                color: 'var(--sage)',
                display: 'grid',
                placeItems: 'center',
                margin: '0 auto 1rem',
              }}
            >
              <CheckCircle2 size={30} />
            </div>
            <h3
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '1.75rem',
                color: 'var(--crimson)',
                margin: '0 0 0.5rem',
              }}
            >
              Your FemHealth request is ready!
            </h3>
            <p style={{ color: 'var(--taupe)', margin: '0 0 1.25rem' }}>
              Thank you, <strong>{name}</strong>. Because this site runs locally without a live
              scheduling server, click below to send your pre-filled inquiry directly to{' '}
              <strong>{BRAND.email}</strong> in one click.
            </p>

            <div
              style={{
                textAlign: 'left',
                background: 'var(--bg-cream)',
                border: '1px solid var(--border-warm)',
                borderRadius: 'var(--radius-md)',
                padding: '1rem 1.2rem',
                fontSize: '0.88rem',
                marginBottom: '1.35rem',
              }}
            >
              <div>
                <strong>Offering:</strong> {program}
              </div>
              <div>
                <strong>Focus:</strong> {lifeStage}
              </div>
              <div>
                <strong>Timing:</strong> {preferredSlot}
              </div>
              {notes && (
                <div>
                  <strong>Notes:</strong> {notes}
                </div>
              )}
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', justifyContent: 'center' }}>
              <a href={mailtoHref} className="btn btn-primary">
                <Mail size={16} />
                Send Email to {BRAND.email}
              </a>
              <button type="button" className="btn btn-secondary" onClick={onClose}>
                Back to Website
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
