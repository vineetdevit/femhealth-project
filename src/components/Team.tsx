import { Instagram, Sparkles } from 'lucide-react';
import { TEAM_MEMBERS } from '../data/femhealthData';

interface TeamProps {
  onOpenBooking: (defaultProgram?: string) => void;
}

export function Team({ onOpenBooking }: TeamProps) {
  return (
    <section id="team" className="section-pad team-section">
      <div className="container">
        <div className="team-heading-wrap">
          <span className="eyebrow-pill">Meet Our Team</span>
          <h2 className="section-heading" style={{ marginTop: '1rem' }}>
            <span className="team-oval-word">the</span> team.
          </h2>
          <p className="section-lead" style={{ marginInline: 'auto' }}>
            Behind every big idea is a team that cares deeply. We are brought together by a
            shared belief that women deserve better conversations, better support, and a
            genuinely holistic approach to their health.
          </p>
        </div>

        <div className="team-grid">
          {TEAM_MEMBERS.map((member) => (
            <article key={member.id} className="team-card">
              <div className="team-card__pill-avatar" aria-hidden="true">
                {member.initials}
              </div>
              <h3 className="team-card__name">{member.name}</h3>
              <span className="team-card__role">{member.role}</span>
              <p className="team-card__bio">{member.bio}</p>
              <a
                href={member.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="team-card__handle"
              >
                <Instagram size={14} />
                {member.handle}
              </a>
            </article>
          ))}

          <article className="team-card team-card--collective">
            <div className="team-card__pill-avatar" aria-hidden="true">
              <Sparkles size={28} />
            </div>
            <h3 className="team-card__name">Our Growing Collective</h3>
            <span className="team-card__role">Multidisciplinary Expansion</span>
            <p className="team-card__bio">
              We are expanding our ecosystem across clinical nutrition, mental health,
              movement, and women’s health research—so every question has a thoughtful,
              evidence-grounded home.
            </p>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => onOpenBooking('Collaborate / Join Waitlist')}
            >
              Connect With Us
            </button>
          </article>
        </div>
      </div>
    </section>
  );
}
