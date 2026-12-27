import React, { useEffect, useState } from 'react';
import { X, Calendar } from 'lucide-react';
import { EVENT_CATEGORIES } from '../../data/wave3Data';
import { fetchEvents } from '../../services/api/interactupClient';

export default function EventsCalendarModal({ isOpen, onClose }) {
  const [category, setCategory] = useState('All');
  const [state, setState] = useState({ loading: true, connected: false, items: [], message: '' });

  useEffect(() => {
    if (!isOpen) return;
    let active = true;
    fetchEvents().then((res) => {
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

  const filtered = state.items.filter((e) => category === 'All' || e.category === category);

  return (
    <div className="feature-modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label="Events Calendar">
      <div className="feature-modal" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header" style={{ marginBottom: 0 }}>
          <div>
            <div className="drawer-zone">Campus Event District</div>
            <h2 className="drawer-title">Events & Community Calendar</h2>
          </div>
          <button type="button" className="drawer-close" onClick={onClose} aria-label="Close calendar">
            <X size={16} />
          </button>
        </div>

        <div className="chip-row">
          {EVENT_CATEGORIES.map((cat) => (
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
          <p style={{ fontSize: 13, color: 'var(--ink-muted)' }}>Checking upcoming campus events…</p>
        ) : state.connected && filtered.length > 0 ? (
          <div style={{ display: 'grid', gap: 8 }}>
            {filtered.map((ev) => (
              <div key={ev.id} className="ladder-row">
                <div>
                  <strong>{ev.title}</strong>
                  <div style={{ fontSize: 11.5, color: 'var(--ink-muted)' }}>
                    {ev.date} · {ev.venue || 'InteractUp Campus'}
                  </div>
                </div>
                <Calendar size={14} color="#2c4c38" />
              </div>
            ))}
          </div>
        ) : (
          <div className="drawer-notice" style={{ marginBottom: 0 }}>
            <strong>{state.connected ? 'No Events Published Yet' : 'Live Event Feed Pending'}:</strong>{' '}
            {state.connected
              ? category === 'All'
                ? 'Backend is connected, and 0 events are currently stored. Sign in as Admin (Portal → Admin CMS → Event) to publish your first event.'
                : `No events published under "${category}" yet.`
              : state.message || 'Backend not connected.'}{' '}
            Expired events and fabricated attendance counts are never displayed.
          </div>
        )}
      </div>
    </div>
  );
}
