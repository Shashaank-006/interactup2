import React, { useEffect, useState } from 'react';
import { X, Users } from 'lucide-react';
import { fetchMentors } from '../../services/api/interactupClient';

export default function MentorshipModal({ isOpen, onClose }) {
  const [state, setState] = useState({ loading: true, connected: false, items: [], message: '' });

  useEffect(() => {
    if (!isOpen) return;
    let active = true;
    fetchMentors().then((res) => {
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

  return (
    <div className="feature-modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label="Mentorship Lounge">
      <div className="feature-modal" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header" style={{ marginBottom: 0 }}>
          <div>
            <div className="drawer-zone">Mentorship Conservatory · Privacy-First</div>
            <h2 className="drawer-title">Mentorship & Career Guidance</h2>
          </div>
          <button type="button" className="drawer-close" onClick={onClose} aria-label="Close mentorship">
            <X size={16} />
          </button>
        </div>

        <p style={{ fontSize: 13.5, lineHeight: 1.56, color: '#3b453c' }}>
          Connect for career discussions, resume reviews, mock interviews, and leadership guidance. Only{' '}
          <strong>verified and explicitly opted-in mentors</strong> appear in this room.
        </p>

        {state.loading ? (
          <p style={{ fontSize: 13, color: 'var(--ink-muted)' }}>Checking opted-in mentors…</p>
        ) : state.connected && state.items.length > 0 ? (
          <div style={{ display: 'grid', gap: 8 }}>
            {state.items.map((m) => (
              <div key={m.id} className="ladder-row">
                <div>
                  <strong>{m.name}</strong>
                  <div style={{ fontSize: 11.5, color: 'var(--ink-muted)' }}>{m.expertise}</div>
                </div>
                <Users size={14} color="#2c4c38" />
              </div>
            ))}
          </div>
        ) : (
          <div className="drawer-notice" style={{ marginBottom: 0 }}>
            <strong>Mentor Directory Updating</strong>
            <div style={{ marginTop: 4 }}>
              Verified, opted-in mentor profiles are published ahead of each cohort. Visit{' '}
              <a href="https://interactup.in/" target="_blank" rel="noopener noreferrer" style={{ color: 'inherit', fontWeight: 600 }}>
                interactup.in
              </a>{' '}
              for active coaching and mentorship applications.
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
