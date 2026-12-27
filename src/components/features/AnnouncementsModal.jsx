import React, { useEffect, useState } from 'react';
import { X, ExternalLink, Bell } from 'lucide-react';
import { PUBLIC_ANNOUNCEMENTS, ECOSYSTEM_STATS } from '../../data/interactupSiteData';
import { fetchAnnouncements } from '../../services/api/interactupClient';

export default function AnnouncementsModal({ isOpen, onClose }) {
  const [liveItems, setLiveItems] = useState([]);

  useEffect(() => {
    if (!isOpen) return;
    fetchAnnouncements().then((res) => {
      if (res.connected && res.ok && Array.isArray(res.data?.items) && res.data.items.length > 0) {
        setLiveItems(res.data.items);
      } else {
        setLiveItems([]);
      }
    });
  }, [isOpen]);

  if (!isOpen) return null;

  const items = liveItems.length > 0 ? liveItems : PUBLIC_ANNOUNCEMENTS;

  return (
    <div className="feature-modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label="Announcements & Newsletters">
      <div className="feature-modal" style={{ width: 'min(680px, 100%)' }} onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header" style={{ marginBottom: 0 }}>
          <div>
            <div className="drawer-zone">Community Notice Hall · Live Hub Console</div>
            <h2 className="drawer-title">Announcements & Newsletters</h2>
          </div>
          <button type="button" className="drawer-close" onClick={onClose} aria-label="Close announcements">
            <X size={16} />
          </button>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {ECOSYSTEM_STATS.map((s) => (
            <div key={s.label} style={{ padding: '7px 12px', borderRadius: 10, background: 'rgba(39,68,50,0.08)', fontSize: 11.5 }}>
              <strong style={{ color: 'var(--forest-deep)', marginRight: 5 }}>{s.value}</strong>
              <span style={{ color: 'var(--ink-muted)' }}>{s.label}</span>
            </div>
          ))}
        </div>

        <div style={{ display: 'grid', gap: 10 }}>
          {items.map((a) => (
            <div key={a.id} className="ladder-row" style={{ alignItems: 'flex-start', flexDirection: 'column', gap: 6, padding: 14 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 10, fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--terracotta)' }}>
                <Bell size={12} /> {a.tag || 'Update'} · {a.date || ''}
              </div>
              <strong style={{ fontSize: 15.5, color: 'var(--forest-deep)' }}>{a.title}</strong>
              <p style={{ fontSize: 13, lineHeight: 1.55, color: '#39433a' }}>{a.body || a.desc}</p>
              {a.ctaUrl && (
                <a href={a.ctaUrl} target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ textDecoration: 'none', padding: '7px 14px', fontSize: 11.5 }}>
                  <ExternalLink size={12} /> {a.ctaLabel || 'Open Link'}
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
