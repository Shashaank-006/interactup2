import React, { useState } from 'react';
import { CAMPUS_LOCATIONS, STREAM_POINTS } from '../../data/campusData';

/**
 * Miniature physical compass map acting as persistent spatial orientation.
 * Clicking any landmark dot smoothly flies the camera directly to that building.
 */
export default function CampusMinimap({ selectedLocation, hoveredLocation, onSelectLocation }) {
  const [expanded, setExpanded] = useState(false);

  const mapToSvg = ([x, z]) => {
    const scale = 1.48;
    return [100 + x * scale, 100 + z * scale];
  };

  const streamPath = STREAM_POINTS.map((p, idx) => {
    const [sx, sy] = mapToSvg(p);
    return `${idx === 0 ? 'M' : 'L'} ${sx.toFixed(1)} ${sy.toFixed(1)}`;
  }).join(' ');

  return (
    <div className="minimap-wrap">
      <div
        className={`minimap-panel ${expanded ? 'expanded' : ''}`}
        onClick={() => setExpanded((e) => !e)}
        role="region"
        aria-label="Campus orientation map"
        title="Click map edge to resize"
      >
        <svg viewBox="0 0 200 200" width="100%" height="100%" style={{ display: 'block' }}>
          {/* Compass rings */}
          <circle cx="100" cy="100" r="94" fill="#e9e1d0" stroke="rgba(39,68,50,0.18)" strokeWidth="1" />
          <circle cx="100" cy="100" r="64" fill="none" stroke="rgba(39,68,50,0.1)" strokeDasharray="3 4" />
          <circle cx="100" cy="100" r="32" fill="none" stroke="rgba(39,68,50,0.1)" strokeDasharray="2 3" />

          {/* Stream */}
          <path d={streamPath} fill="none" stroke="#6c9694" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" opacity="0.65" />

          {/* Cardinal marks */}
          <text x="100" y="13" textAnchor="middle" fontSize="8" fontWeight="700" fill="#2c4c38">
            N
          </text>
          <text x="100" y="194" textAnchor="middle" fontSize="7" fontWeight="700" fill="#6b746c">
            S
          </text>
          <text x="10" y="103" textAnchor="middle" fontSize="7" fontWeight="700" fill="#6b746c">
            W
          </text>
          <text x="190" y="103" textAnchor="middle" fontSize="7" fontWeight="700" fill="#6b746c">
            E
          </text>

          {/* Building landmarks */}
          {CAMPUS_LOCATIONS.map((loc) => {
            const [cx, cy] = mapToSvg([loc.position[0], loc.position[2]]);
            const isActive = selectedLocation?.id === loc.id;
            const isHov = hoveredLocation?.id === loc.id;
            return (
              <g
                key={loc.id}
                style={{ cursor: 'pointer' }}
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectLocation(loc);
                }}
              >
                <circle
                  cx={cx}
                  cy={cy}
                  r={isActive ? 5.8 : isHov ? 5.0 : loc.category === 'core' ? 4.4 : 3.2}
                  fill={isActive ? '#dca044' : loc.category === 'initiative' ? '#b3623a' : '#2c4c38'}
                  stroke="#f6f0e5"
                  strokeWidth={isActive ? 2 : 1.1}
                />
                <title>{loc.name}</title>
              </g>
            );
          })}
        </svg>
        <span className="minimap-label">{expanded ? 'Campus Atlas' : 'Compass'}</span>
      </div>
    </div>
  );
}
