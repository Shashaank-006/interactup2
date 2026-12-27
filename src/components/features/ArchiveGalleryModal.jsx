import React, { useEffect, useState } from 'react';
import { X, Film } from 'lucide-react';
import { ARCHIVE_CATEGORIES } from '../../data/wave2Data';
import { fetchArchiveMedia } from '../../services/api/interactupClient';

export default function ArchiveGalleryModal({ isOpen, onClose }) {
  const [category, setCategory] = useState('all');
  const [state, setState] = useState({ loading: true, connected: false, items: [], message: '' });

  useEffect(() => {
    if (!isOpen) return;
    let active = true;
    setState((s) => ({ ...s, loading: true }));
    fetchArchiveMedia(category).then((res) => {
      if (!active) return;
      if (res.connected && res.ok && Array.isArray(res.data?.items)) {
        setState({ loading: false, connected: true, items: res.data.items, message: '' });
      } else {
        setState({
          loading: false,
          connected: false,
          items: [],
          message: res.message || 'Archive media feed not connected yet.',
        });
      }
    });
    return () => {
      active = false;
    };
  }, [isOpen, category]);

  if (!isOpen) return null;

  return (
    <div className="feature-modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label="Live Experience Archive">
      <div className="feature-modal" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header" style={{ marginBottom: 0 }}>
          <div>
            <div className="drawer-zone">Exhibition & Memory Gallery</div>
            <h2 className="drawer-title">Live Experience Archive</h2>
          </div>
          <button type="button" className="drawer-close" onClick={onClose} aria-label="Close archive">
            <X size={16} />
          </button>
        </div>

        <div className="chip-row" role="tablist" aria-label="Archive categories">
          {ARCHIVE_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={category === cat.id}
              className={`chip-btn ${category === cat.id ? 'active' : ''}`}
              onClick={() => setCategory(cat.id)}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {state.loading ? (
          <p style={{ fontSize: 13, color: 'var(--ink-muted)' }}>Checking gallery feed…</p>
        ) : state.connected && state.items.length > 0 ? (
          <div style={{ display: 'grid', gap: 10 }}>
            {state.items.map((item) => (
              <a
                key={item.id}
                href={item.url}
                target="_blank"
                rel="noreferrer"
                className="atlas-item"
                style={{ textDecoration: 'none' }}
              >
                <div>
                  <div className="atlas-item-name">{item.title}</div>
                  <div className="atlas-item-meta">{item.category}</div>
                </div>
                <Film size={15} color="#2c4c38" />
              </a>
            ))}
          </div>
        ) : (
          <div className="drawer-notice" style={{ marginBottom: 0 }}>
            <strong>Awaiting Original Media Feed:</strong> {state.message} All 5 original archive categories are preserved
            and ready to display real photos, talks, and reels once `VITE_API_BASE_URL` is connected.
          </div>
        )}
      </div>
    </div>
  );
}
