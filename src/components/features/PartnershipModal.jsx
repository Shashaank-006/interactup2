import React, { useState } from 'react';
import { X, Send } from 'lucide-react';
import { PARTNERSHIP_PILLARS } from '../../data/wave3Data';
import externalLinks from '../../config/externalLinks.json';
import { submitPartnershipInquiry } from '../../services/api/interactupClient';

export default function PartnershipModal({ isOpen, onClose }) {
  const [institution, setInstitution] = useState('');
  const [contact, setContact] = useState('');
  const [focus, setFocus] = useState(PARTNERSHIP_PILLARS[0]);
  const [notes, setNotes] = useState('');
  const [status, setStatus] = useState(null);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await submitPartnershipInquiry({ institution, contact, focus, notes });
    setStatus(res);
  };

  return (
    <div className="feature-modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label="Establish Your InteractUp Chapter">
      <div className="feature-modal" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header" style={{ marginBottom: 0 }}>
          <div>
            <div className="drawer-zone">Campus Partnership District</div>
            <h2 className="drawer-title">Establish Your InteractUp Chapter</h2>
          </div>
          <button type="button" className="drawer-close" onClick={onClose} aria-label="Close partnership">
            <X size={16} />
          </button>
        </div>

        <div className="chip-row">
          {PARTNERSHIP_PILLARS.map((p) => (
            <span key={p} className="chip-btn" style={{ cursor: 'default', fontSize: 11 }}>
              {p}
            </span>
          ))}
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 10 }}>
          <div className="feature-field">
            <label htmlFor="cp-inst">College / University Name</label>
            <input id="cp-inst" className="feature-input" value={institution} onChange={(e) => setInstitution(e.target.value)} required placeholder="Official institution name" />
          </div>
          <div className="feature-field">
            <label htmlFor="cp-contact">Representative Name & Official Email</label>
            <input id="cp-contact" className="feature-input" value={contact} onChange={(e) => setContact(e.target.value)} required placeholder="Name · dean/faculty/lead email" />
          </div>
          <div className="feature-field">
            <label htmlFor="cp-focus">Primary Collaboration Pillar</label>
            <select id="cp-focus" className="feature-select" value={focus} onChange={(e) => setFocus(e.target.value)}>
              {PARTNERSHIP_PILLARS.map((p) => (
                <option key={p}>{p}</option>
              ))}
            </select>
          </div>
          <div className="feature-field">
            <label htmlFor="cp-notes">Goals or Proposed Timeline</label>
            <textarea id="cp-notes" className="feature-textarea" value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Share expected student cohort, competitions, or immersion interest..." />
          </div>
          <button type="submit" className="btn-primary" style={{ justifySelf: 'start' }}>
            <Send size={14} /> Send Partnership Inquiry
          </button>
        </form>

        {status && (
          <div className="drawer-notice" style={{ marginBottom: 0 }}>
            <strong>{status.ok ? 'Inquiry Sent' : 'Direct Contact Available'}:</strong>{' '}
            {status.ok ? (
              status.message || 'Thank you — our institutional partnerships team will review this.'
            ) : (
              <>
                Online form submission is temporarily unavailable. Reach out directly via{' '}
                <a href={externalLinks.whatsappContact} target="_blank" rel="noopener noreferrer" style={{ color: 'inherit', fontWeight: 600 }}>
                  Official WhatsApp
                </a>{' '}
                or{' '}
                <a href={externalLinks.website} target="_blank" rel="noopener noreferrer" style={{ color: 'inherit', fontWeight: 600 }}>
                  interactup.in
                </a>
                .
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
