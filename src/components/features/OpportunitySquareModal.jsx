import React, { useEffect, useState } from 'react';
import { X, Search, Briefcase } from 'lucide-react';
import { OPPORTUNITY_CATEGORIES, LIVE_PROJECT_TRACKS } from '../../data/wave3Data';
import { fetchOpportunities } from '../../services/api/interactupClient';

export default function OpportunitySquareModal({ isOpen, onClose, initialCategory = 'All' }) {
  const [category, setCategory] = useState(initialCategory);
  const [query, setQuery] = useState('');
  const [state, setState] = useState({ loading: true, connected: false, items: [], message: '' });

  useEffect(() => {
    setCategory(initialCategory);
  }, [initialCategory, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    let active = true;
    fetchOpportunities().then((res) => {
      if (!active) return;
      if (res.connected && res.ok && Array.isArray(res.data?.items)) {
        setState({ loading: false, connected: true, items: res.data.items, message: '' });
      } else {
        setState({ loading: false, connected: false, items: [], message: res.message || '' });
      }
    });
    return () => {
      active = false;
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const filtered = state.items.filter((item) => {
    const catOk = category === 'All' || item.category === category;
    const qOk = !query.trim() || `${item.title} ${item.summary || ''}`.toLowerCase().includes(query.toLowerCase());
    return catOk && qOk;
  });

  return (
    <div className="feature-modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label="Opportunity Square">
      <div className="feature-modal" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header" style={{ marginBottom: 0 }}>
          <div>
            <div className="drawer-zone">Opportunity Square · Marketplace</div>
            <h2 className="drawer-title">Discover Opportunities</h2>
          </div>
          <button type="button" className="drawer-close" onClick={onClose} aria-label="Close marketplace">
            <X size={16} />
          </button>
        </div>

        <div style={{ position: 'relative' }}>
          <Search size={14} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: '#6b746c' }} />
          <input
            type="search"
            className="feature-input"
            style={{ paddingLeft: 34 }}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter opportunities by title, skill, or track..."
          />
        </div>

        <div className="chip-row">
          {OPPORTUNITY_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`chip-btn ${category === cat ? 'active' : ''}`}
              onClick={() => setCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {state.loading ? (
          <p style={{ fontSize: 13, color: 'var(--ink-muted)' }}>Checking Opportunity Square feed…</p>
        ) : state.connected && filtered.length > 0 ? (
          <div style={{ display: 'grid', gap: 8 }}>
            {filtered.map((item) => (
              <div key={item.id} className="ladder-row" style={{ alignItems: 'flex-start', flexDirection: 'column' }}>
                <strong>{item.title}</strong>
                <span style={{ fontSize: 12, color: 'var(--ink-muted)' }}>{item.category} · {item.deadline || 'Open'}</span>
              </div>
            ))}
          </div>
        ) : (
          <div className="drawer-notice" style={{ marginBottom: 0 }}>
            <strong>{state.connected ? 'No Opportunities Published Yet' : 'Live Marketplace Feed Pending'}:</strong>{' '}
            {state.connected
              ? 'Backend is connected, and 0 opportunities are currently stored. Sign in as Admin (Portal → Admin CMS → Opportunity) to publish listings.'
              : state.message || 'Backend not connected.'}{' '}
            Zero fabricated internships, competitions, or deadlines are shown.
          </div>
        )}

        <div style={{ borderTop: '1px solid rgba(34,41,35,0.1)', paddingTop: 12 }}>
          <div style={{ fontSize: 10, letterSpacing: '0.18em', textTransform: 'uppercase', fontWeight: 700, color: 'var(--terracotta)', marginBottom: 8 }}>
            Official Live Project Execution Tracks (Preserved)
          </div>
          <div style={{ display: 'grid', gap: 6 }}>
            {LIVE_PROJECT_TRACKS.map((tr) => (
              <div key={tr.id} className="ladder-row" style={{ padding: '8px 12px' }}>
                <div>
                  <strong style={{ fontSize: 13, color: 'var(--forest-deep)' }}>{tr.name}</strong>
                  <div style={{ fontSize: 11.5, color: 'var(--ink-muted)' }}>{tr.focus}</div>
                </div>
                <Briefcase size={14} color="#2c4c38" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
