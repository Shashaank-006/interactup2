import React, { useEffect, useState } from 'react';
import { X, Repeat, Plus } from 'lucide-react';
import { createSkillExchange, fetchSkillExchanges } from '../../services/api/interactupClient';

export default function SkillExchangeModal({ isOpen, onClose }) {
  const [state, setState] = useState({ loading: true, connected: false, items: [], message: '' });
  const [kind, setKind] = useState('offer');
  const [skill, setSkill] = useState('');
  const [domain, setDomain] = useState('Public Speaking');
  const [note, setNote] = useState('');
  const [msg, setMsg] = useState('');

  const load = () => {
    fetchSkillExchanges().then((res) => {
      if (res.connected && res.ok) {
        setState({ loading: false, connected: true, items: res.data.items || [], message: '' });
      } else {
        setState({ loading: false, connected: false, items: [], message: res.message || '' });
      }
    });
  };

  useEffect(() => {
    if (isOpen) load();
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await createSkillExchange({ kind, skill, domain, note });
    if (res.ok) {
      setSkill('');
      setNote('');
      setMsg('Posted to Skill Exchange.');
      load();
    } else {
      setMsg('Posting is temporarily unavailable here — join the official InteractUp community to share or request skills.');
    }
  };

  return (
    <div className="feature-modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label="Skill Exchange">
      <div className="feature-modal" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header" style={{ marginBottom: 0 }}>
          <div>
            <div className="drawer-zone">Collaborative Learning Lounge</div>
            <h2 className="drawer-title">Peer-to-Peer Skill Exchange</h2>
          </div>
          <button type="button" className="drawer-close" onClick={onClose} aria-label="Close skill exchange">
            <X size={16} />
          </button>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 10 }}>
          <div className="chip-row">
            <button type="button" className={`chip-btn ${kind === 'offer' ? 'active' : ''}`} onClick={() => setKind('offer')}>
              Offer a Skill
            </button>
            <button type="button" className={`chip-btn ${kind === 'request' ? 'active' : ''}`} onClick={() => setKind('request')}>
              Request Help
            </button>
          </div>
          <input className="feature-input" placeholder="Skill (e.g. Debate framing, Figma, Valuation)" value={skill} onChange={(e) => setSkill(e.target.value)} required />
          <select className="feature-select" value={domain} onChange={(e) => setDomain(e.target.value)}>
            <option>Public Speaking</option>
            <option>Programming</option>
            <option>Design</option>
            <option>Marketing</option>
            <option>Finance</option>
            <option>Research</option>
            <option>Entrepreneurship</option>
          </select>
          <input className="feature-input" placeholder="Short note on format or availability" value={note} onChange={(e) => setNote(e.target.value)} />
          <button type="submit" className="btn-primary" style={{ justifySelf: 'start' }}>
            <Plus size={14} /> Post Exchange
          </button>
          {msg && <span style={{ fontSize: 12, color: 'var(--earth)' }}>{msg}</span>}
        </form>

        <div style={{ borderTop: '1px solid rgba(34,41,35,0.1)', paddingTop: 12, display: 'grid', gap: 6 }}>
          {!state.connected ? (
            <div className="drawer-notice" style={{ marginBottom: 0 }}>
              <strong>Peer Exchange Board:</strong> Community skill offers and requests appear here as new cohort
              rounds open.
            </div>
          ) : state.items.length === 0 ? (
            <p style={{ fontSize: 12.5, color: 'var(--ink-muted)' }}>No peer skill exchanges posted yet.</p>
          ) : (
            state.items.map((it) => (
              <div key={it.id} className="ladder-row">
                <div>
                  <strong>{it.skill}</strong>
                  <div style={{ fontSize: 11.5, color: 'var(--ink-muted)' }}>
                    {it.kind.toUpperCase()} · {it.domain} · {it.memberName}
                  </div>
                </div>
                <Repeat size={14} color="#2c4c38" />
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
