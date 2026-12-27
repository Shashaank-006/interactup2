import React, { useState } from 'react';
import { X, Award, ExternalLink } from 'lucide-react';
import { COMMITTEE_MEMBERS, COMMITTEE_PRIVILEGES } from '../../data/interactupSiteData';

export default function CommitteeModal({ isOpen, onClose }) {
  const [tab, setTab] = useState('team');

  if (!isOpen) return null;

  return (
    <div className="feature-modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label="National Core Committee">
      <div className="feature-modal" style={{ width: 'min(820px, 100%)' }} onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header" style={{ marginBottom: 0 }}>
          <div>
            <div className="drawer-zone">Leadership & Governance · Official interactup.in Roster</div>
            <h2 className="drawer-title">National Core Committee ({COMMITTEE_MEMBERS.length})</h2>
          </div>
          <button type="button" className="drawer-close" onClick={onClose} aria-label="Close committee">
            <X size={16} />
          </button>
        </div>

        <div className="chip-row">
          <button type="button" className={`chip-btn ${tab === 'team' ? 'active' : ''}`} onClick={() => setTab('team')}>
            Meet the Team ({COMMITTEE_MEMBERS.length})
          </button>
          <button type="button" className={`chip-btn ${tab === 'benefits' ? 'active' : ''}`} onClick={() => setTab('benefits')}>
            Benefits & Career Vault ({COMMITTEE_PRIVILEGES.length})
          </button>
        </div>

        {tab === 'team' ? (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(175px, 1fr))', gap: 12 }}>
            {COMMITTEE_MEMBERS.map((m) => (
              <div
                key={m.id}
                style={{
                  background: 'rgba(255,255,255,0.72)',
                  border: '1px solid rgba(39,68,50,0.16)',
                  borderRadius: 14,
                  overflow: 'hidden',
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                <div style={{ height: 170, background: '#263329', overflow: 'hidden' }}>
                  <img
                    src={m.image}
                    alt={`${m.name} — ${m.role}`}
                    loading="lazy"
                    style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top center' }}
                  />
                </div>
                <div style={{ padding: '10px 12px', display: 'grid', gap: 3 }}>
                  <div style={{ fontSize: 9.5, letterSpacing: '0.14em', textTransform: 'uppercase', fontWeight: 700, color: 'var(--terracotta)' }}>
                    {m.role}
                  </div>
                  <strong style={{ fontFamily: 'var(--font-display)', fontSize: 21, color: 'var(--forest-deep)', lineHeight: 1.05 }}>
                    {m.name}
                  </strong>
                  <span style={{ fontSize: 10, color: 'var(--ink-muted)', fontWeight: 600 }}>{m.tenure}</span>
                  <p style={{ fontSize: 11.5, color: '#39433a', lineHeight: 1.4, marginTop: 2 }}>{m.trait}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div style={{ display: 'grid', gap: 8 }}>
            {COMMITTEE_PRIVILEGES.map((p) => (
              <div key={p.title} className="ladder-row" style={{ alignItems: 'flex-start', flexDirection: 'column', gap: 4 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--terracotta)', fontSize: 10, fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase' }}>
                  <Award size={12} /> {p.tag}
                </div>
                <strong style={{ fontSize: 14, color: 'var(--forest-deep)' }}>{p.title}</strong>
                <p style={{ fontSize: 12.5, lineHeight: 1.5, color: '#3d473e' }}>{p.desc}</p>
              </div>
            ))}
            <a
              href="https://wa.me/918383848516"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
              style={{ justifySelf: 'start', textDecoration: 'none', marginTop: 4 }}
            >
              <ExternalLink size={13} /> Volunteer for Core Committee
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
