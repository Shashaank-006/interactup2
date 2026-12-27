import React, { useMemo, useState } from 'react';
import { X, Copy, Check } from 'lucide-react';
import { LINKEDIN_ACCOMPLISHMENT_TYPES, formatLinkedInPost } from '../../data/wave2Data';

export default function LinkedInBuilderModal({ isOpen, onClose }) {
  const [type, setType] = useState('speaking');
  const [headline, setHeadline] = useState('');
  const [details, setDetails] = useState('');
  const [takeaway, setTakeaway] = useState('');
  const [copied, setCopied] = useState(false);

  const output = useMemo(
    () => formatLinkedInPost({ type, headline, details, takeaway }),
    [type, headline, details, takeaway]
  );

  if (!isOpen) return null;

  const handleCopy = async () => {
    await navigator.clipboard?.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="feature-modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label="LinkedIn Portfolio Builder">
      <div className="feature-modal" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header" style={{ marginBottom: 0 }}>
          <div>
            <div className="drawer-zone">Personal Branding Studio</div>
            <h2 className="drawer-title">LinkedIn Portfolio Builder</h2>
          </div>
          <button type="button" className="drawer-close" onClick={onClose} aria-label="Close builder">
            <X size={16} />
          </button>
        </div>

        <div className="feature-field">
          <label htmlFor="li-type">Accomplishment Type</label>
          <select id="li-type" className="feature-select" value={type} onChange={(e) => setType(e.target.value)}>
            {LINKEDIN_ACCOMPLISHMENT_TYPES.map((t) => (
              <option key={t.id} value={t.id}>
                {t.label}
              </option>
            ))}
          </select>
        </div>

        <div className="feature-field">
          <label htmlFor="li-head">One-Line Milestone</label>
          <input
            id="li-head"
            className="feature-input"
            value={headline}
            onChange={(e) => setHeadline(e.target.value)}
            placeholder="e.g. Completed my first impromptu debate with InteractUp Fluency Studio"
          />
        </div>

        <div className="feature-field">
          <label htmlFor="li-details">What You Actually Did</label>
          <textarea
            id="li-details"
            className="feature-textarea"
            value={details}
            onChange={(e) => setDetails(e.target.value)}
            placeholder="Share honest specifics about the session, project, or challenge..."
          />
        </div>

        <div className="feature-field">
          <label htmlFor="li-takeaway">Key Takeaway</label>
          <input
            id="li-takeaway"
            className="feature-input"
            value={takeaway}
            onChange={(e) => setTakeaway(e.target.value)}
            placeholder="e.g. Structuring thoughts in 3 beats calms nerves faster than memorizing lines."
          />
        </div>

        <div>
          <div style={{ fontSize: 10.5, letterSpacing: '0.16em', textTransform: 'uppercase', fontWeight: 700, color: 'var(--forest)', marginBottom: 6 }}>
            Ready-to-Post Draft (Built strictly from your input)
          </div>
          <div className="preview-post">{output}</div>
        </div>

        <div style={{ display: 'flex', gap: 8 }}>
          <button type="button" className="btn-primary" onClick={handleCopy}>
            {copied ? <Check size={14} /> : <Copy size={14} />} {copied ? 'Copied to Clipboard' : 'Copy Post'}
          </button>
          <button type="button" className="btn-secondary" onClick={onClose}>
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
