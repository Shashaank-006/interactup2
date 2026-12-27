import React, { useEffect, useState } from 'react';
import { X, ExternalLink, Play } from 'lucide-react';
import { ARCHIVE_CATEGORIES } from '../../data/wave2Data';
import { VERIFIED_PUBLIC_ARCHIVE } from '../../data/publicArchive';
import { fetchArchiveMedia } from '../../services/api/interactupClient';

export default function ArchiveGalleryModal({ isOpen, onClose }) {
  const [category, setCategory] = useState('all');
  const [activeItem, setActiveItem] = useState(null);
  const [backendItems, setBackendItems] = useState([]);

  useEffect(() => {
    if (!isOpen) return;
    let active = true;
    fetchArchiveMedia(category).then((res) => {
      if (!active) return;
      if (res.connected && res.ok && Array.isArray(res.data?.items) && res.data.items.length > 0) {
        setBackendItems(res.data.items);
      } else {
        setBackendItems([]);
      }
    });
    return () => {
      active = false;
    };
  }, [isOpen, category]);

  if (!isOpen) return null;

  const sourceList = backendItems.length > 0 ? backendItems : VERIFIED_PUBLIC_ARCHIVE;
  const filtered = sourceList.filter((item) => category === 'all' || item.category === category);

  return (
    <div className="feature-modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label="Live Experience Archive">
      <div className="feature-modal" style={{ width: 'min(760px, 100%)' }} onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header" style={{ marginBottom: 0 }}>
          <div>
            <div className="drawer-zone">Exhibition & Memory Gallery · Verified interactup.in Media</div>
            <h2 className="drawer-title">Live Experience Archive ({filtered.length})</h2>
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
              onClick={() => {
                setCategory(cat.id);
                setActiveItem(null);
              }}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {activeItem && (
          <div style={{ background: '#1e2721', borderRadius: 14, padding: 14, color: '#f6f0e5', display: 'grid', gap: 8 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
              <strong style={{ fontSize: 14 }}>{activeItem.title}</strong>
              <button type="button" className="booth-mini-btn" onClick={() => setActiveItem(null)}>
                Close Preview
              </button>
            </div>
            {activeItem.type === 'video' ? (
              <video src={activeItem.url} controls playsInline style={{ width: '100%', maxHeight: 300, borderRadius: 10, background: '#000' }} />
            ) : (
              <img src={activeItem.url} alt={activeItem.title} style={{ width: '100%', maxHeight: 320, objectFit: 'contain', borderRadius: 10 }} />
            )}
            <p style={{ fontSize: 12.5, lineHeight: 1.5, color: 'rgba(246,240,229,0.82)' }}>{activeItem.desc}</p>
            <a href={activeItem.url} target="_blank" rel="noreferrer" className="booth-mini-btn" style={{ justifySelf: 'start', textDecoration: 'none' }}>
              <ExternalLink size={12} /> Open Original Asset
            </a>
          </div>
        )}

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(210px, 1fr))', gap: 10 }}>
          {filtered.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveItem(item)}
              style={{
                textAlign: 'left',
                border: '1px solid rgba(34,41,35,0.14)',
                borderRadius: 12,
                overflow: 'hidden',
                background: 'rgba(255,255,255,0.65)',
                cursor: 'pointer',
                padding: 0,
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <div style={{ height: 118, background: '#263128', position: 'relative', display: 'grid', placeItems: 'center', overflow: 'hidden' }}>
                {item.type === 'image' ? (
                  <img src={item.url} alt={item.title} loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, color: '#f4cb80' }}>
                    <Play size={22} />
                    <span style={{ fontSize: 10, letterSpacing: '0.12em', textTransform: 'uppercase' }}>Video Reel</span>
                  </div>
                )}
              </div>
              <div style={{ padding: '10px 11px' }}>
                <div style={{ fontSize: 9.5, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--terracotta)', fontWeight: 700 }}>
                  {item.tag || item.category}
                </div>
                <div style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--forest-deep)', marginTop: 2, lineHeight: 1.25 }}>
                  {item.title}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
