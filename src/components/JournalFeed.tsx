import { useEffect, useState } from 'react';
import { BookOpen, ExternalLink, Instagram, X } from 'lucide-react';
import { BRAND, JOURNAL_NOTES, type JournalNote } from '../data/femhealthData';

export function JournalFeed() {
  const [selectedNote, setSelectedNote] = useState<JournalNote | null>(null);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setSelectedNote(null);
      }
    }
    if (selectedNote) {
      window.addEventListener('keydown', handleKeyDown);
      return () => window.removeEventListener('keydown', handleKeyDown);
    }
  }, [selectedNote]);

  return (
    <section id="journal" className="section-pad">
      <div className="container">
        <div className="programs__header">
          <div>
            <span className="eyebrow-pill">
              <Instagram size={13} />
              From {BRAND.handle}
            </span>
            <h2 className="section-heading">
              Conversations &amp; <em>educational notes</em>
            </h2>
            <p className="section-lead">
              Explore highlights directly from our Instagram series on cycle literacy,
              holistic nutrition, and building care without shame.
            </p>
          </div>

          <a
            href={BRAND.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary btn-sm"
          >
            <Instagram size={15} />
            Follow {BRAND.handle}
            <ExternalLink size={14} />
          </a>
        </div>

        <div className="journal-grid">
          {JOURNAL_NOTES.map((note) => (
            <article key={note.id} className="journal-card">
              <div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '0.5rem',
                  }}
                >
                  <span className="eyebrow-pill eyebrow-pill--soft">{note.tag}</span>
                  <span className="journal-card__date">{note.date}</span>
                </div>
                <h3 className="journal-card__title">{note.title}</h3>
                <p className="journal-card__excerpt">{note.excerpt}</p>
              </div>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.75rem',
                  paddingTop: '0.75rem',
                  borderTop: '1px solid var(--border-warm)',
                }}
              >
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={() => setSelectedNote(note)}
                >
                  <BookOpen size={14} />
                  Read Note
                </button>
                <a
                  href={note.postUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    fontSize: '0.82rem',
                    fontWeight: 600,
                    color: 'var(--crimson)',
                    textDecoration: 'none',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.3rem',
                  }}
                >
                  View Post <ExternalLink size={13} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selectedNote && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="journal-modal-title"
          onClick={() => setSelectedNote(null)}
        >
          <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="modal-close"
              aria-label="Close article reader"
              onClick={() => setSelectedNote(null)}
            >
              <X size={18} />
            </button>

            <span className="eyebrow-pill eyebrow-pill--soft">{selectedNote.tag}</span>
            <p style={{ fontSize: '0.82rem', color: 'var(--taupe-light)', margin: '0.75rem 0 0' }}>
              Published on {selectedNote.date} • {BRAND.handle}
            </p>
            <h3
              id="journal-modal-title"
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '1.75rem',
                color: 'var(--crimson)',
                margin: '0.35rem 0 1rem',
              }}
            >
              {selectedNote.title}
            </h3>

            <div style={{ display: 'grid', gap: '0.9rem', color: 'var(--espresso)' }}>
              {selectedNote.fullText.map((paragraph) => (
                <p key={paragraph} style={{ margin: 0 }}>
                  {paragraph}
                </p>
              ))}
            </div>

            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '0.45rem',
                margin: '1.35rem 0',
              }}
            >
              {selectedNote.hashtags.map((tag) => (
                <span
                  key={tag}
                  style={{
                    fontSize: '0.78rem',
                    background: 'var(--bg-cream)',
                    border: '1px solid var(--border-warm)',
                    padding: '0.25rem 0.65rem',
                    borderRadius: '999px',
                    color: 'var(--taupe)',
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>

            <a
              href={selectedNote.postUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-sm"
            >
              Open Original Post on Instagram
              <ExternalLink size={14} />
            </a>
          </div>
        </div>
      )}
    </section>
  );
}
