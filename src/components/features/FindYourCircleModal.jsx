import React, { useState } from 'react';
import { X, ArrowRight, RotateCcw, Compass } from 'lucide-react';
import { QUIZ_QUESTIONS, computeCircleRecommendations } from '../../data/wave2Data';
import { LOCATION_BY_ID } from '../../data/campusData';

export default function FindYourCircleModal({ isOpen, onClose, onVisitLocation }) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({ profile: '', goal: '', commitment: '' });

  if (!isOpen) return null;

  const isDone = step >= QUIZ_QUESTIONS.length;
  const current = QUIZ_QUESTIONS[step];
  const recs = isDone ? computeCircleRecommendations(answers) : [];

  const handleChoose = (optionId) => {
    const next = { ...answers, [current.id]: optionId };
    setAnswers(next);
    setStep((s) => s + 1);
  };

  const reset = () => {
    setAnswers({ profile: '', goal: '', commitment: '' });
    setStep(0);
  };

  return (
    <div className="feature-modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label="Find Your Circle">
      <div className="feature-modal" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header" style={{ marginBottom: 0 }}>
          <div>
            <div className="drawer-zone">Spatial Initiative Matcher · 3 Questions</div>
            <h2 className="drawer-title">Find Your Circle</h2>
          </div>
          <button type="button" className="drawer-close" onClick={onClose} aria-label="Close quiz">
            <X size={16} />
          </button>
        </div>

        {!isDone ? (
          <>
            <div style={{ display: 'flex', gap: 6 }}>
              {QUIZ_QUESTIONS.map((q, i) => (
                <span
                  key={q.id}
                  style={{
                    flex: 1,
                    height: 3,
                    borderRadius: 99,
                    background: i <= step ? 'var(--forest)' : 'rgba(34,41,35,0.14)',
                  }}
                />
              ))}
            </div>
            <div style={{ fontSize: 10.5, letterSpacing: '0.18em', textTransform: 'uppercase', fontWeight: 700, color: 'var(--terracotta)' }}>
              {current.step}
            </div>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 26, color: 'var(--forest-deep)', lineHeight: 1.15 }}>
              {current.prompt}
            </h3>
            <div style={{ display: 'grid', gap: 8 }}>
              {current.options.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  className={`quiz-option ${answers[current.id] === opt.id ? 'selected' : ''}`}
                  onClick={() => handleChoose(opt.id)}
                >
                  <strong style={{ fontSize: 13.5, color: 'var(--forest-deep)' }}>{opt.label}</strong>
                  <span style={{ fontSize: 11.5, color: 'var(--ink-muted)' }}>{opt.hint}</span>
                </button>
              ))}
            </div>
            {step > 0 && (
              <button type="button" className="btn-secondary" style={{ alignSelf: 'start' }} onClick={() => setStep((s) => s - 1)}>
                Previous question
              </button>
            )}
          </>
        ) : (
          <>
            <p style={{ fontSize: 13.5, lineHeight: 1.55, color: '#3b453c' }}>
              Based on your profile, priority, and weekly rhythm, here are your recommended InteractUp campus destinations.
              Select any building to fly directly there:
            </p>
            <div style={{ display: 'grid', gap: 10 }}>
              {recs.map((rec) => {
                const loc = LOCATION_BY_ID[rec.locationId];
                if (!loc) return null;
                return (
                  <div key={rec.locationId} className="ladder-row" style={{ alignItems: 'flex-start', flexDirection: 'column', gap: 6 }}>
                    <div style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
                      <div>
                        <strong style={{ fontSize: 14.5, color: 'var(--forest-deep)' }}>{loc.name}</strong>
                        <div style={{ fontSize: 10.5, color: 'var(--terracotta)', textTransform: 'uppercase', letterSpacing: '0.12em', fontWeight: 700 }}>
                          {loc.zone}
                        </div>
                      </div>
                      <button
                        type="button"
                        className="btn-primary"
                        onClick={() => {
                          onVisitLocation(loc);
                          onClose();
                        }}
                      >
                        <Compass size={13} /> Travel <ArrowRight size={13} />
                      </button>
                    </div>
                    <p style={{ fontSize: 12.5, color: 'var(--ink-muted)', lineHeight: 1.48 }}>{rec.reason}</p>
                  </div>
                );
              })}
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <button type="button" className="btn-secondary" onClick={reset}>
                <RotateCcw size={13} /> Retake Quiz
              </button>
              <button type="button" className="btn-secondary" onClick={onClose}>
                Return to Campus
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
