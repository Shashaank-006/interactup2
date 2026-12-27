import React, { useEffect, useState } from 'react';
import { X, Building2 } from 'lucide-react';
import { fetchChapters } from '../../services/api/interactupClient';

export default function ChapterHubModal({ isOpen, onClose, onOpenPartnerships }) {
  const [state, setState] = useState({ loading: true, connected: false, items: [], message: '' });

  useEffect(() => {
    if (!isOpen) return;
    fetchChapters().then((res) => {
      if (res.connected && res.ok) setState({ loading: false, connected: true, items: res.data.items || [], message: '' });
      else setState({ loading: false, connected: false, items: [], message: res.message || '' });
    });
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="feature-modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label="Campus Chapter Hub">
      <div className="feature-modal" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header" style={{ marginBottom: 0 }}>
          <div>
            <div className="drawer-zone">Campus Management Hub</div>
            <h2 className="drawer-title">Verified Campus Chapters</h2>
          </div>
          <button type="button" className="drawer-close" onClick={onClose} aria-label="Close chapters">
            <X size={16} />
          </button>
        </div>

        {!state.connected ? (
          <div className="drawer-notice" style={{ marginBottom: 0 }}>
            <strong>Chapter Directory:</strong> Campus chapter listings are updated regularly. Interested in bringing
            InteractUp to your college? Submit an inquiry below.
          </div>
        ) : state.items.length === 0 ? (
          <p style={{ fontSize: 13, color: 'var(--ink-muted)' }}>No campus chapters published yet.</p>
        ) : (
          <div style={{ display: 'grid', gap: 8 }}>
            {state.items.map((ch) => (
              <div key={ch.id} className="ladder-row">
                <div>
                  <strong>{ch.name}</strong>
                  <div style={{ fontSize: 11.5, color: 'var(--ink-muted)' }}>Coordinator: {ch.coordinator || 'TBA'}</div>
                </div>
                <Building2 size={14} color="#2c4c38" />
              </div>
            ))}
          </div>
        )}

        <button type="button" className="btn-primary" style={{ alignSelf: 'start' }} onClick={onOpenPartnerships}>
          Establish Your InteractUp Chapter
        </button>
      </div>
    </div>
  );
}
