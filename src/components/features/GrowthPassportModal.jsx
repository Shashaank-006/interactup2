import React, { useEffect, useState } from 'react';
import { X, Compass, Save, Check } from 'lucide-react';
import { PASSPORT_DOMAINS } from '../../data/wave3Data';
import { LOCATION_BY_ID } from '../../data/campusData';

const PASSPORT_KEY = 'interactup_growth_passport_v1';

const EMPTY = {
  profile: 'Undergraduate student',
  domain: PASSPORT_DOMAINS[0],
  existingSkills: '',
  desiredSkills: '',
  aspiration: '',
  weeklyHours: '3–5 hrs/week',
};

export default function GrowthPassportModal({ isOpen, onClose, onVisitLocation }) {
  const [form, setForm] = useState(() => {
    try {
      const saved = localStorage.getItem(PASSPORT_KEY);
      return saved ? { ...EMPTY, ...JSON.parse(saved) } : EMPTY;
    } catch {
      return EMPTY;
    }
  });
  const [savedToast, setSavedToast] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    setSavedToast(false);
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSave = (e) => {
    e.preventDefault();
    try {
      localStorage.setItem(PASSPORT_KEY, JSON.stringify(form));
    } catch {
      // ignore
    }
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 2000);
  };

  const suggestedBuilding =
    form.domain.includes('Speaking')
      ? 'fluency-studio'
      : form.domain.includes('Startup')
      ? 'startup-district'
      : form.domain.includes('Strategy') || form.domain.includes('AI')
      ? 'mind-nutrients'
      : form.domain.includes('Theatre')
      ? 'theatre-studio'
      : form.domain.includes('Social')
      ? 'social-centre'
      : form.domain.includes('Branding')
      ? 'personal-branding'
      : 'student-community';

  const targetLoc = LOCATION_BY_ID[suggestedBuilding];

  return (
    <div className="feature-modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label="Personal Growth Passport">
      <div className="feature-modal" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header" style={{ marginBottom: 0 }}>
          <div>
            <div className="drawer-zone">Personal Journey · Member Roadmap</div>
            <h2 className="drawer-title">Personal Growth Passport</h2>
          </div>
          <button type="button" className="drawer-close" onClick={onClose} aria-label="Close passport">
            <X size={16} />
          </button>
        </div>

        <div className="drawer-notice" style={{ marginBottom: 0 }}>
          <strong>Saved On This Device:</strong> Your Growth Passport is stored privately in your browser so you can
          revisit and update your roadmap anytime. No personal data leaves your device.
        </div>

        <form onSubmit={handleSave} style={{ display: 'grid', gap: 12 }}>
          <div className="feature-field">
            <label htmlFor="pp-profile">Current Profile</label>
            <select id="pp-profile" className="feature-select" value={form.profile} onChange={(e) => setForm({ ...form, profile: e.target.value })}>
              <option>Undergraduate student</option>
              <option>Postgraduate / specialized degree</option>
              <option>Early-stage founder</option>
              <option>Working professional</option>
              <option>Creative / artist / writer</option>
            </select>
          </div>

          <div className="feature-field">
            <label htmlFor="pp-domain">Primary Domain</label>
            <select id="pp-domain" className="feature-select" value={form.domain} onChange={(e) => setForm({ ...form, domain: e.target.value })}>
              {PASSPORT_DOMAINS.map((d) => (
                <option key={d}>{d}</option>
              ))}
            </select>
          </div>

          <div className="feature-field">
            <label htmlFor="pp-existing">Existing Skills</label>
            <input
              id="pp-existing"
              className="feature-input"
              value={form.existingSkills}
              onChange={(e) => setForm({ ...form, existingSkills: e.target.value })}
              placeholder="e.g. Research, Python, Writing..."
            />
          </div>

          <div className="feature-field">
            <label htmlFor="pp-desired">Skills You Want to Build</label>
            <input
              id="pp-desired"
              className="feature-input"
              value={form.desiredSkills}
              onChange={(e) => setForm({ ...form, desiredSkills: e.target.value })}
              placeholder="e.g. Stage confidence, Financial valuation, Product pitching..."
            />
          </div>

          <div className="feature-field">
            <label htmlFor="pp-aspiration">Career / Growth Aspiration</label>
            <textarea
              id="pp-aspiration"
              className="feature-textarea"
              value={form.aspiration}
              onChange={(e) => setForm({ ...form, aspiration: e.target.value })}
              placeholder="What do you want to achieve over the next 6–12 months?"
            />
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            <button type="submit" className="btn-primary">
              {savedToast ? <Check size={14} /> : <Save size={14} />} {savedToast ? 'Saved Locally' : 'Save Passport Draft'}
            </button>
            {targetLoc && (
              <button
                type="button"
                className="btn-secondary"
                onClick={() => {
                  onVisitLocation(targetLoc);
                  onClose();
                }}
              >
                <Compass size={14} /> Visit {targetLoc.shortLabel}
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
