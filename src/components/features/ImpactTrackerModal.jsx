import React, { useEffect, useState } from 'react';
import { X, Leaf } from 'lucide-react';
import { fetchImpactCampaigns } from '../../services/api/interactupClient';

export default function ImpactTrackerModal({ isOpen, onClose }) {
  const [state, setState] = useState({ loading: true, connected: false, items: [], message: '' });

  useEffect(() => {
    if (!isOpen) return;
    fetchImpactCampaigns().then((res) => {
      if (res.connected && res.ok) setState({ loading: false, connected: true, items: res.data.items || [], message: '' });
      else setState({ loading: false, connected: false, items: [], message: res.message || '' });
    });
  }, [isOpen]);

  if (!isOpen) return null;

  const verifiedHoursTotal = state.items.reduce((acc, c) => acc + Number(c.verifiedHours || 0), 0);

  return (
    <div className="feature-modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label="Community Impact Tracker">
      <div className="feature-modal" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header" style={{ marginBottom: 0 }}>
          <div>
            <div className="drawer-zone">InteractUp Social · Impact Landscape</div>
            <h2 className="drawer-title">Community Impact Tracker</h2>
          </div>
          <button type="button" className="drawer-close" onClick={onClose} aria-label="Close impact tracker">
            <X size={16} />
          </button>
        </div>

        <div className="booth-metrics" style={{ borderTop: 'none', paddingTop: 0 }}>
          <div className="booth-metric" style={{ background: 'rgba(39,68,50,0.08)' }}>
            <span style={{ color: 'var(--forest)' }}>Verified Campaigns</span>
            <strong style={{ color: 'var(--forest-deep)' }}>{state.connected ? state.items.length : '—'}</strong>
          </div>
          <div className="booth-metric" style={{ background: 'rgba(39,68,50,0.08)' }}>
            <span style={{ color: 'var(--forest)' }}>Verified Hours</span>
            <strong style={{ color: 'var(--forest-deep)' }}>{state.connected ? verifiedHoursTotal : '—'}</strong>
          </div>
        </div>

        {!state.connected ? (
          <div className="drawer-notice" style={{ marginBottom: 0 }}>
            <strong>Impact Highlights:</strong> Verified campaign logs and volunteer hours are published here as new
            community drives conclude. Explore our Initiatives & Announcements for current social programs.
          </div>
        ) : state.items.length === 0 ? (
          <p style={{ fontSize: 13, color: 'var(--ink-muted)' }}>No verified social campaigns published yet.</p>
        ) : (
          <div style={{ display: 'grid', gap: 8 }}>
            {state.items.map((c) => (
              <div key={c.id} className="ladder-row">
                <div>
                  <strong>{c.title}</strong>
                  <div style={{ fontSize: 11.5, color: 'var(--ink-muted)' }}>{Number(c.verifiedHours || 0)} verified hrs</div>
                </div>
                <Leaf size={14} color="#2c4c38" />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
