import React, { useState } from 'react';
import { X, ShieldCheck, AlertCircle } from 'lucide-react';
import { verifyCertificateById } from '../../services/api/interactupClient';

export default function CertificateVerificationModal({ isOpen, onClose }) {
  const [certId, setCertId] = useState('');
  const [checking, setChecking] = useState(false);
  const [outcome, setOutcome] = useState(null);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setChecking(true);
    const res = await verifyCertificateById(certId);
    setOutcome(res);
    setChecking(false);
  };

  return (
    <div className="feature-modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label="Certificate Verification">
      <div className="feature-modal" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header" style={{ marginBottom: 0 }}>
          <div>
            <div className="drawer-zone">Leadership & Governance Hall · Official Registry</div>
            <h2 className="drawer-title">Public Certificate Verification</h2>
          </div>
          <button type="button" className="drawer-close" onClick={onClose} aria-label="Close verification">
            <X size={16} />
          </button>
        </div>

        <p style={{ fontSize: 13.5, lineHeight: 1.58, color: '#3b453c' }}>
          Verification requires the <strong>exact unique Certificate ID</strong> issued by InteractUp. Name-only lookup
          is intentionally disabled to prevent false matches.
        </p>

        <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 12 }}>
          <div className="feature-field">
            <label htmlFor="cert-id-input">Unique Certificate ID</label>
            <input
              id="cert-id-input"
              type="text"
              className="feature-input"
              value={certId}
              onChange={(e) => setCertId(e.target.value)}
              placeholder="e.g. IU-2026-XXXX-XXXX"
              required
            />
          </div>
          <button type="submit" className="btn-primary" disabled={checking} style={{ justifySelf: 'start' }}>
            <ShieldCheck size={15} /> {checking ? 'Verifying…' : 'Verify Certificate'}
          </button>
        </form>

        {outcome && (
          <div
            className="drawer-notice"
            style={{
              marginBottom: 0,
              borderLeftColor: outcome.ok ? '#2c4c38' : '#b3623a',
              background: outcome.ok ? 'rgba(44,76,56,0.1)' : 'rgba(179,98,58,0.1)',
            }}
          >
            <div style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
              <AlertCircle size={15} style={{ flexShrink: 0, marginTop: 1 }} />
              <div>
                <strong>{outcome.ok ? 'Verified Record Found' : outcome.connected ? 'Verification Result' : 'Verification Currently Unavailable'}</strong>
                <div style={{ marginTop: 4 }}>
                  {outcome.ok
                    ? JSON.stringify(outcome.data)
                    : outcome.connected
                    ? outcome.message
                    : 'Online verification is temporarily unavailable. Please check back shortly or contact the InteractUp team via interactup.in.'}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
