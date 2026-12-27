import React from 'react';
import { X, ExternalLink, GraduationCap } from 'lucide-react';
import { IMMERSION_DATA } from '../../data/interactupSiteData';

export default function ImmersionModal({ isOpen, onClose, onOpenPartnerships }) {
  if (!isOpen) return null;

  return (
    <div className="feature-modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label="University Immersion Program">
      <div className="feature-modal" style={{ width: 'min(760px, 100%)' }} onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header" style={{ marginBottom: 0 }}>
          <div>
            <div className="drawer-zone">Institutional Experiential Learning · New Delhi</div>
            <h2 className="drawer-title">{IMMERSION_DATA.title}</h2>
          </div>
          <button type="button" className="drawer-close" onClick={onClose} aria-label="Close immersion">
            <X size={16} />
          </button>
        </div>

        <p style={{ fontSize: 14, lineHeight: 1.6, color: '#313a32' }}>
          <strong>{IMMERSION_DATA.tagline}</strong> Customizable multi-day immersion programmes in New Delhi combining
          live market challenges, strategic mind games, and structured behavioural observation tracked via{' '}
          <strong>InteractUp Credits</strong>.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: 8 }}>
          {IMMERSION_DATA.stats.map((s) => (
            <div key={s.label} style={{ padding: '10px 12px', borderRadius: 12, background: 'rgba(39,68,50,0.08)' }}>
              <div style={{ fontSize: 10, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--terracotta)', fontWeight: 700 }}>{s.label}</div>
              <strong style={{ fontSize: 14.5, color: 'var(--forest-deep)' }}>{s.value}</strong>
            </div>
          ))}
        </div>

        <div>
          <div style={{ fontSize: 10, letterSpacing: '0.18em', textTransform: 'uppercase', fontWeight: 700, color: 'var(--forest)', marginBottom: 8 }}>
            4-Stage Pedagogical Architecture
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 8 }}>
            {IMMERSION_DATA.pedagogy.map((p) => (
              <div key={p.step} className="ladder-row" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: 3 }}>
                <strong style={{ fontSize: 12, color: 'var(--terracotta)' }}>{p.step} · {p.title}</strong>
                <span style={{ fontSize: 11.5, color: '#3b453c', lineHeight: 1.4 }}>{p.desc}</span>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div style={{ fontSize: 10, letterSpacing: '0.18em', textTransform: 'uppercase', fontWeight: 700, color: 'var(--forest)', marginBottom: 8 }}>
            Workshops, Simulations & Flagship Arenas
          </div>
          <div style={{ display: 'grid', gap: 6 }}>
            {IMMERSION_DATA.formats.map((f) => (
              <div key={f.title} className="ladder-row" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: 2 }}>
                <strong style={{ fontSize: 13.5, color: 'var(--forest-deep)' }}>{f.title}</strong>
                <span style={{ fontSize: 12, color: 'var(--ink-muted)' }}>{f.desc}</span>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div style={{ fontSize: 10, letterSpacing: '0.18em', textTransform: 'uppercase', fontWeight: 700, color: 'var(--forest)', marginBottom: 6 }}>
            12 Core Competencies Developed
          </div>
          <div className="chip-row">
            {IMMERSION_DATA.competencies.map((c) => (
              <span key={c} className="chip-btn" style={{ cursor: 'default', fontSize: 11 }}>
                {c}
              </span>
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          <button type="button" className="btn-primary" onClick={onOpenPartnerships}>
            <GraduationCap size={14} /> Request College Proposal
          </button>
          <a href={IMMERSION_DATA.url} target="_blank" rel="noopener noreferrer" className="btn-secondary" style={{ textDecoration: 'none' }}>
            <ExternalLink size={13} /> Open Full Immersion Page
          </a>
        </div>
      </div>
    </div>
  );
}
