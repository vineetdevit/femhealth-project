import { useState } from 'react';
import {
  Check,
  HeartHandshake,
  Sparkles,
  BookOpen,
  Users,
  Leaf,
  ArrowRight,
} from 'lucide-react';
import { PROGRAMS, type ProgramOffering } from '../data/femhealthData';

interface ProgramsProps {
  onOpenBooking: (defaultProgram?: string) => void;
}

const CATEGORIES = ['All', '1:1 Care', 'Programmes', 'Workshops & Community'] as const;
type CategoryFilter = (typeof CATEGORIES)[number];

function getProgramIcon(id: string) {
  switch (id) {
    case 'one-on-one-support':
      return <HeartHandshake size={20} />;
    case 'embodied-reset':
      return <Sparkles size={20} />;
    case 'woman-within':
      return <BookOpen size={20} />;
    case 'life-stage-groups':
      return <Leaf size={20} />;
    default:
      return <Users size={20} />;
  }
}

export function Programs({ onOpenBooking }: ProgramsProps) {
  const [filter, setFilter] = useState<CategoryFilter>('All');

  const visiblePrograms: ProgramOffering[] =
    filter === 'All' ? PROGRAMS : PROGRAMS.filter((p) => p.category === filter);

  return (
    <section id="programs" className="section-pad">
      <div className="container">
        <div className="programs__header">
          <div>
            <span className="eyebrow-pill">What to Expect</span>
            <h2 className="section-heading">
              Thoughtful ways to <em>work with us</em>
            </h2>
            <p className="section-lead">
              Every service is built around one belief: women deserve to feel informed,
              supported, and empowered to care for their health.
            </p>
          </div>

          <div className="filter-tabs" role="tablist" aria-label="Filter offerings">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={filter === category}
                className={`filter-tab ${filter === category ? 'is-active' : ''}`}
                onClick={() => setFilter(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="programs__grid">
          {visiblePrograms.map((program) => (
            <article
              key={program.id}
              className={`program-card ${program.isSignature ? 'program-card--signature' : ''}`}
            >
              <div>
                <div className="program-card__top">
                  <span className="program-card__icon" aria-hidden="true">
                    {getProgramIcon(program.id)}
                  </span>
                  <span className="program-card__status">{program.badge}</span>
                </div>

                <h3 className="program-card__title">{program.title}</h3>
                <p className="program-card__subtitle">{program.subtitle}</p>
                <p className="program-card__desc">{program.description}</p>

                <ul className="program-card__points">
                  {program.highlights.map((pt) => (
                    <li key={pt}>
                      <Check size={15} />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                className={`btn btn-sm ${program.isSignature ? 'btn-primary' : 'btn-secondary'}`}
                style={{ width: '100%' }}
                onClick={() => onOpenBooking(program.title)}
              >
                {program.ctaLabel}
                <ArrowRight size={15} />
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
