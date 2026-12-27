import React, { useMemo, useState } from 'react';
import { X, ArrowUpRight, Search } from 'lucide-react';
import { CAMPUS_LOCATIONS } from '../../data/campusData';
import { OFFICIAL_SECTIONS_NAV } from '../../data/interactupSiteData';

/**
 * Accessible direct navigation index for keyboard and screen-reader users,
 * plus quick exploration across all 10 official interactup.in pages and 24 locations.
 */
export default function CampusDirectory({ isOpen, onClose, onSelectLocation, onOpenFeature, selectedLocation }) {
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return CAMPUS_LOCATIONS;
    return CAMPUS_LOCATIONS.filter(
      (l) =>
        l.name.toLowerCase().includes(q) ||
        l.zone.toLowerCase().includes(q) ||
        l.summary.toLowerCase().includes(q)
    );
  }, [query]);

  if (!isOpen) return null;

  const core = filtered.filter((l) => l.category === 'core');
  const initiatives = filtered.filter((l) => l.category === 'initiative');
  const platform = filtered.filter((l) => l.category === 'platform');

  const renderGroup = (title, items) => {
    if (items.length === 0) return null;
    return (
      <div>
        <div className="atlas-group-title">
          {title} ({items.length})
        </div>
        <div className="atlas-list">
          {items.map((loc) => (
            <button
              key={loc.id}
              type="button"
              className="atlas-item"
              onClick={() => {
                onSelectLocation(loc);
                onClose();
              }}
              style={
                selectedLocation?.id === loc.id
                  ? { borderColor: '#dca044', background: 'rgba(220,160,68,0.12)' }
                  : undefined
              }
            >
              <div>
                <div className="atlas-item-name">{loc.name}</div>
                <div className="atlas-item-meta">{loc.zone}</div>
              </div>
              <ArrowUpRight size={15} color="#2c4c38" />
            </button>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="atlas-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-label="Campus directory">
      <div className="atlas-panel" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header" style={{ marginBottom: 0 }}>
          <div>
            <div className="drawer-zone">Direct Spatial Navigation</div>
            <h2 className="drawer-title">Campus Atlas</h2>
          </div>
          <button type="button" className="drawer-close" onClick={onClose} aria-label="Close directory">
            <X size={16} />
          </button>
        </div>

        <p style={{ fontSize: 12.5, lineHeight: 1.55, color: '#515b52' }}>
          Select any building, initiative, or platform hub to travel directly there across the 3D campus.
        </p>

        <div style={{ position: 'relative' }}>
          <Search
            size={14}
            style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: '#6b746c' }}
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search initiatives, buildings, districts..."
            className="atlas-search"
            style={{ paddingLeft: 34 }}
            aria-label="Search campus locations"
          />
        </div>

        <div>
          <div className="atlas-group-title">All 10 Official interactup.in Sections</div>
          <div className="chip-row">
            {OFFICIAL_SECTIONS_NAV.map((sec) => (
              <button
                key={sec.id}
                type="button"
                className="chip-btn"
                onClick={() => {
                  onOpenFeature?.(sec.modal);
                  onClose();
                }}
              >
                {sec.label}
              </button>
            ))}
          </div>
        </div>

        {renderGroup('Core Threshold', core)}
        {renderGroup('13 InteractUp Initiatives', initiatives)}
        {renderGroup('Platform Hubs & Governance', platform)}
      </div>
    </div>
  );
}
