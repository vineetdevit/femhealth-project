import { useState } from 'react';
import { ArrowRight, RotateCcw, Sparkles } from 'lucide-react';

interface CareFinderQuizProps {
  onSelectRecommendation: (programName: string, notesSummary: string) => void;
}

interface QuizAnswers {
  focus: string;
  challenge: string;
  format: string;
}

const STEPS = [
  {
    key: 'focus' as const,
    question: 'Which season or focus feels closest to your life right now?',
    options: [
      {
        title: 'Cycle & Hormonal Literacy',
        desc: 'Understanding irregular patterns, PMS shifts, energy dips, or PCOS cues.',
      },
      {
        title: 'Nourishment Beyond Diet Rules',
        desc: 'Healing food confusion, cravings, digestion, and metabolic energy calmly.',
      },
      {
        title: 'Mind, Stress & Emotional Wellbeing',
        desc: 'Connecting nutrition with sleep, burnout, resilience, and body trust.',
      },
      {
        title: 'Life Transitions & Longevity',
        desc: 'Fertility prep, postpartum recovery, perimenopause, or healthy aging.',
      },
    ],
  },
  {
    key: 'challenge' as const,
    question: 'What has felt most frustrating on your health journey so far?',
    options: [
      {
        title: 'Conflicting wellness advice everywhere',
        desc: 'Unsure what is actually backed by science versus internet trends.',
      },
      {
        title: 'Overwhelming 20-step routines',
        desc: 'Plans that feel impossible to keep up with alongside real work and life.',
      },
      {
        title: 'Feeling dismissed or navigating alone',
        desc: 'Wanting a supportive space to ask candid questions without shame.',
      },
      {
        title: 'Disconnected physical & mental care',
        desc: 'Treating nutrition separately from stress, mood, and lived environment.',
      },
    ],
  },
  {
    key: 'format' as const,
    question: 'What kind of support feels most grounding for you?',
    options: [
      {
        title: 'Personalized 1:1 Guidance',
        desc: 'Tailored nutrition and wellbeing support centered around my own history.',
      },
      {
        title: 'Structured Signature Programme',
        desc: 'An integrated, step-by-step holistic reset covering body and mind.',
      },
      {
        title: 'Interactive Workshops',
        desc: 'Practical learning sessions unpacking body literacy & everyday habits.',
      },
      {
        title: 'Shared Support Circle',
        desc: 'Connecting with women navigating the same health stage together.',
      },
    ],
  },
];

function computeRecommendation(answers: QuizAnswers) {
  if (answers.format.includes('1:1')) {
    return {
      program: '1:1 Support',
      headline: 'Personalized 1:1 Clinical Nutrition & Wellbeing Support',
      rationale:
        'Because you want tailored care aligned with your personal routine, symptoms, and labs, starting with 1:1 Support gives you direct, humane guidance without rigid rules.',
      teamLens: 'Clinical Nutrition + Counseling Psychology Integration',
    };
  }
  if (answers.format.includes('Workshops')) {
    return {
      program: "'The Woman Within'",
      headline: "'The Woman Within' Workshop Series",
      rationale:
        'An approachable, evidence-informed entry point exploring self-awareness, body literacy, nourishment, and emotional wellbeing in lively conversation.',
      teamLens: 'Multidisciplinary Workshops (Nutrition • Mind • Research)',
    };
  }
  if (answers.format.includes('Support Circle') || answers.challenge.includes('alone')) {
    return {
      program: 'Life Stage & Health Support Groups',
      headline: 'Life Stage & Health Support Groups',
      rationale:
        'Knowing you are not alone changes how you heal. These facilitated circles unite reliable women’s health literacy with shared community empathy.',
      teamLens: 'Guided Peer Learning + Research-Backed Clarity',
    };
  }
  return {
    program: "'The Embodied Reset'",
    headline: "'The Embodied Reset' Signature Holistic Programme",
    rationale:
      'Designed as an integrated mind-body-nutrition experience—bridging hormones, metabolic health, lifestyle habits, and emotional resilience without overwhelm.',
    teamLens: 'Full Holistic Architecture: Nutrition • Mind • Lifestyle • Longevity',
  };
}

export function CareFinderQuiz({ onSelectRecommendation }: CareFinderQuizProps) {
  const [stepIdx, setStepIdx] = useState(0);
  const [answers, setAnswers] = useState<QuizAnswers>({
    focus: '',
    challenge: '',
    format: '',
  });

  const isComplete = Boolean(answers.focus && answers.challenge && answers.format);
  const currentStep = STEPS[stepIdx];
  const recommendation = isComplete ? computeRecommendation(answers) : null;

  function handleChoose(value: string) {
    const updated = { ...answers, [currentStep.key]: value };
    setAnswers(updated);
    if (stepIdx < STEPS.length - 1) {
      setStepIdx((prev) => prev + 1);
    }
  }

  function handleReset() {
    setAnswers({ focus: '', challenge: '', format: '' });
    setStepIdx(0);
  }

  return (
    <section id="care-finder" className="section-pad quiz-section">
      <div className="container">
        <div style={{ marginBottom: '2rem' }}>
          <span className="eyebrow-pill">Interactive Path Finder</span>
          <h2 className="section-heading">
            Not sure where to begin? <em>Let’s match your care path.</em>
          </h2>
          <p className="section-lead">
            Answer three quick reflections to find which FemHealth Project offering fits your
            season best.
          </p>
        </div>

        <div className="quiz-card">
          {!isComplete ? (
            <>
              <div className="quiz-progress">
                <span style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--crimson)' }}>
                  Step {stepIdx + 1} of {STEPS.length}
                </span>
                <div className="quiz-progress__bars" aria-hidden="true">
                  {STEPS.map((s, idx) => (
                    <div
                      key={s.key}
                      className={`quiz-progress__bar ${idx <= stepIdx ? 'is-done' : ''}`}
                    />
                  ))}
                </div>
              </div>

              <h3 className="quiz-question">{currentStep.question}</h3>

              <div className="quiz-options">
                {currentStep.options.map((option) => (
                  <button
                    key={option.title}
                    type="button"
                    className={`quiz-option ${
                      answers[currentStep.key] === option.title ? 'is-selected' : ''
                    }`}
                    onClick={() => handleChoose(option.title)}
                  >
                    <span className="quiz-option__title">{option.title}</span>
                    <span className="quiz-option__desc">{option.desc}</span>
                  </button>
                ))}
              </div>

              {stepIdx > 0 && (
                <div style={{ marginTop: '1.25rem' }}>
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={() => setStepIdx((prev) => Math.max(0, prev - 1))}
                  >
                    Back to previous question
                  </button>
                </div>
              )}
            </>
          ) : (
            recommendation && (
              <div className="quiz-result">
                <div>
                  <span className="eyebrow-pill eyebrow-pill--soft">
                    <Sparkles size={13} />
                    Recommended Fit for You
                  </span>
                  <h3
                    style={{
                      fontFamily: 'var(--font-serif)',
                      fontSize: 'clamp(1.65rem, 3vw, 2.25rem)',
                      color: 'var(--crimson)',
                      margin: '0.8rem 0 0.65rem',
                    }}
                  >
                    {recommendation.headline}
                  </h3>
                  <p style={{ color: 'var(--taupe)', margin: '0 0 1rem' }}>
                    {recommendation.rationale}
                  </p>
                  <p style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--espresso)' }}>
                    Focus Lens: <span style={{ color: 'var(--crimson)' }}>{recommendation.teamLens}</span>
                  </p>
                </div>

                <div className="quiz-result__box">
                  <p style={{ fontSize: '0.84rem', margin: '0 0 0.75rem', color: 'var(--taupe)' }}>
                    <strong>Your reflections:</strong>
                    <br />• {answers.focus}
                    <br />• {answers.challenge}
                    <br />• {answers.format}
                  </p>
                  <div style={{ display: 'grid', gap: '0.65rem' }}>
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={() =>
                        onSelectRecommendation(
                          recommendation.program,
                          `Focus: ${answers.focus} | Frustration: ${answers.challenge} | Format: ${answers.format}`
                        )
                      }
                    >
                      Continue with {recommendation.program}
                      <ArrowRight size={16} />
                    </button>
                    <button type="button" className="btn btn-ghost btn-sm" onClick={handleReset}>
                      <RotateCcw size={14} />
                      Retake Path Finder
                    </button>
                  </div>
                </div>
              </div>
            )
          )}
        </div>
      </div>
    </section>
  );
}
