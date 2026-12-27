import React, { useEffect, useState } from 'react';
import { X, BookOpen } from 'lucide-react';
import { LIBRARY_CATEGORIES, MIND_NUTRIENT_TOPICS } from '../../data/wave3Data';
import { fetchResources } from '../../services/api/interactupClient';

export default function LibraryModal({ isOpen, onClose }) {
  const [category, setCategory] = useState('All');
  const [state, setState] = useState({ loading: true, connected: false, items: [], message: '' });

  useEffect(() => {
    if (!isOpen) return;
    let active = true;
    fetchResources().then((res) => {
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

  const filtered = state.items.filter((r) => category === 'All' || r.category === category);

  return (
    <div className="feature-modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label="Campus Library">
      <div className="feature-modal" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header" style={{ marginBottom: 0 }}>
          <div>
            <div className="drawer-zone">Campus Library & Mind Nutrients</div>
            <h2 className="drawer-title">Learning Resource Library</h2>
          </div>
          <button type="button" className="drawer-close" onClick={onClose} aria-label="Close library">
            <X size={16} />
          </button>
        </div>

        <div className="chip-row">
          {LIBRARY_CATEGORIES.map((cat) => (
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
          <p style={{ fontSize: 13, color: 'var(--ink-muted)' }}>Checking resource shelves…</p>
        ) : state.connected && filtered.length > 0 ? (
          <div style={{ display: 'grid', gap: 8 }}>
            {filtered.map((res) => (
              <a key={res.id} href={res.url} target="_blank" rel="noreferrer" className="atlas-item" style={{ textDecoration: 'none' }}>
                <div>
                  <div className="atlas-item-name">{res.title}</div>
                  <div className="atlas-item-meta">{res.category}</div>
                </div>
                <BookOpen size={15} color="#2c4c38" />
              </a>
            ))}
          </div>
        ) : (
          <div className="drawer-notice" style={{ marginBottom: 0 }}>
            <strong>{state.connected ? 'No Resources Published Yet' : 'Resource CMS Feed Pending'}:</strong>{' '}
            {state.connected
              ? 'Backend is connected, and 0 learning resources are stored yet. Publish via Portal → Admin CMS → Resource.'
              : state.message}{' '}
            Curated documents, videos, and case studies appear here as soon as published.
          </div>
        )}

        <div style={{ borderTop: '1px solid rgba(34,41,35,0.1)', paddingTop: 12 }}>
          <div style={{ fontSize: 10, letterSpacing: '0.18em', textTransform: 'uppercase', fontWeight: 700, color: 'var(--forest)', marginBottom: 8 }}>
            Mind Nutrients Weekly Peer-Learning Domains
          </div>
          <div className="chip-row">
            {MIND_NUTRIENT_TOPICS.map((t) => (
              <span key={t} className="chip-btn" style={{ cursor: 'default' }}>
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
