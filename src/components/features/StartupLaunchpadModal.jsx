import React, { useState } from 'react';
import { X, CheckSquare, Square, Send } from 'lucide-react';
import { STARTUP_CHECKLIST_ITEMS } from '../../data/wave3Data';
import externalLinks from '../../config/externalLinks.json';
import { submitIdeaPitch } from '../../services/api/interactupClient';

export default function StartupLaunchpadModal({ isOpen, onClose }) {
  const [checks, setChecks] = useState({});
  const [title, setTitle] = useState('');
  const [problem, setProblem] = useState('');
  const [visibility, setVisibility] = useState('private');
  const [status, setStatus] = useState(null);

  if (!isOpen) return null;

  const toggle = (id) => setChecks((c) => ({ ...c, [id]: !c[id] }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await submitIdeaPitch({ title, problem, visibility, checklist: checks });
    setStatus(res);
  };

  return (
    <div className="feature-modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label="Startup Launchpad">
      <div className="feature-modal" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header" style={{ marginBottom: 0 }}>
          <div>
            <div className="drawer-zone">Startup District · Launchpad & Pitch Arena</div>
            <h2 className="drawer-title">Startup Launchpad</h2>
          </div>
          <button type="button" className="drawer-close" onClick={onClose} aria-label="Close launchpad">
            <X size={16} />
          </button>
        </div>

        <div>
          <div style={{ fontSize: 10, letterSpacing: '0.18em', textTransform: 'uppercase', fontWeight: 700, color: 'var(--terracotta)', marginBottom: 8 }}>
            Operational Readiness Checklist
          </div>
          <div style={{ display: 'grid', gap: 6 }}>
            {STARTUP_CHECKLIST_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                className="ladder-row"
                style={{ cursor: 'pointer', textAlign: 'left', width: '100%' }}
                onClick={() => toggle(item.id)}
              >
                <span style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12.5 }}>
                  {checks[item.id] ? <CheckSquare size={15} color="#2c4c38" /> : <Square size={15} color="#8f8a80" />}
                  {item.label}
                </span>
              </button>
            ))}
          </div>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 10, borderTop: '1px solid rgba(34,41,35,0.1)', paddingTop: 12 }}>
          <div style={{ fontSize: 10, letterSpacing: '0.18em', textTransform: 'uppercase', fontWeight: 700, color: 'var(--forest)' }}>
            Submit Idea or Pitch Outline
          </div>
          <div className="feature-field">
            <label htmlFor="st-title">Venture / Idea Name</label>
            <input id="st-title" className="feature-input" value={title} onChange={(e) => setTitle(e.target.value)} required placeholder="Your concept title" />
          </div>
          <div className="feature-field">
            <label htmlFor="st-problem">Problem & Target User</label>
            <textarea id="st-problem" className="feature-textarea" value={problem} onChange={(e) => setProblem(e.target.value)} required placeholder="What real roadblock are you solving?" />
          </div>
          <div className="feature-field">
            <label htmlFor="st-vis">Confidentiality & Visibility</label>
            <select id="st-vis" className="feature-select" value={visibility} onChange={(e) => setVisibility(e.target.value)}>
              <option value="private">Private (Authorized mentors only)</option>
              <option value="team">Team / Co-founder matching pool</option>
              <option value="showcase">Public Startup Showcase</option>
            </select>
          </div>
          <button type="submit" className="btn-primary" style={{ justifySelf: 'start' }}>
            <Send size={14} /> Submit to Launchpad
          </button>
        </form>

        {status && (
          <div className="drawer-notice" style={{ marginBottom: 0 }}>
            <strong>{status.ok ? 'Submitted' : 'Direct Submission Available'}:</strong>{' '}
            {status.ok ? (
              status.message || 'Idea saved.'
            ) : (
              <>
                Keep working through the checklist above, or share your idea directly with the{' '}
                <a href={externalLinks.whatsappStartupGroup} target="_blank" rel="noopener noreferrer" style={{ color: 'inherit', fontWeight: 600 }}>
                  InteractUp Start-Up Group
                </a>
                .
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
