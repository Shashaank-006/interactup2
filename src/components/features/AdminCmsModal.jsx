import React, { useEffect, useState } from 'react';
import { X, PlusCircle, ShieldCheck } from 'lucide-react';
import { adminPublish, fetchAdminOverview } from '../../services/api/interactupClient';

export default function AdminCmsModal({ isOpen, onClose }) {
  const [overview, setOverview] = useState(null);
  const [tab, setTab] = useState('certificates');
  const [fields, setFields] = useState({});
  const [status, setStatus] = useState('');

  const load = () => {
    fetchAdminOverview().then((res) => {
      if (res.ok) setOverview(res.data);
      else setStatus(res.message || 'Admin access required.');
    });
  };

  useEffect(() => {
    if (isOpen) {
      setStatus('');
      load();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const setF = (k, v) => setFields((f) => ({ ...f, [k]: v }));

  const handlePublish = async (e) => {
    e.preventDefault();
    setStatus('');
    const res = await adminPublish(tab, fields);
    if (res.ok) {
      setStatus(
        tab === 'certificates' && res.data?.certificate
          ? `Issued real Certificate ID: ${res.data.certificate.certificateId}`
          : 'Published to live database.'
      );
      setFields({});
      load();
    } else {
      setStatus(res.message || 'Failed to publish.');
    }
  };

  const tabs = [
    { id: 'certificates', label: 'Certificates' },
    { id: 'streak-ledger', label: 'Arena Block' },
    { id: 'opportunities', label: 'Opportunity' },
    { id: 'events', label: 'Event' },
    { id: 'mentors', label: 'Mentor' },
    { id: 'resources', label: 'Resource' },
    { id: 'chapters', label: 'Chapter' },
    { id: 'impact', label: 'Impact' },
  ];

  return (
    <div className="feature-modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label="Admin CMS Console">
      <div className="feature-modal" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header" style={{ marginBottom: 0 }}>
          <div>
            <div className="drawer-zone">Role-Gated · Admin CMS Console</div>
            <h2 className="drawer-title">Publish Platform Data</h2>
          </div>
          <button type="button" className="drawer-close" onClick={onClose} aria-label="Close admin CMS">
            <X size={16} />
          </button>
        </div>

        {overview?.counts && (
          <div className="chip-row">
            {Object.entries(overview.counts).map(([k, v]) => (
              <span key={k} className="chip-btn" style={{ cursor: 'default', fontSize: 10.5 }}>
                {k}: {v}
              </span>
            ))}
          </div>
        )}

        <div className="chip-row">
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              className={`chip-btn ${tab === t.id ? 'active' : ''}`}
              onClick={() => {
                setTab(t.id);
                setFields({});
                setStatus('');
              }}
            >
              {t.label}
            </button>
          ))}
        </div>

        <form onSubmit={handlePublish} style={{ display: 'grid', gap: 10 }}>
          {tab === 'certificates' && (
            <>
              <input className="feature-input" placeholder="Recipient full name" value={fields.recipientName || ''} onChange={(e) => setF('recipientName', e.target.value)} required />
              <input className="feature-input" placeholder="Achievement / Event title" value={fields.achievement || ''} onChange={(e) => setF('achievement', e.target.value)} required />
              <input className="feature-input" type="number" min={1} max={5} placeholder="Streak Level (1–5)" value={fields.level || 1} onChange={(e) => setF('level', Number(e.target.value))} />
            </>
          )}
          {tab === 'streak-ledger' && (
            <>
              <input className="feature-input" type="number" min={-2} max={2} placeholder="Grid X (-2..2)" value={fields.x ?? 0} onChange={(e) => setF('x', Number(e.target.value))} required />
              <input className="feature-input" type="number" min={-2} max={2} placeholder="Grid Z (-2..2)" value={fields.z ?? 0} onChange={(e) => setF('z', Number(e.target.value))} required />
              <input className="feature-input" placeholder="Winner handle" value={fields.toHandle || ''} onChange={(e) => setF('toHandle', e.target.value)} required />
              <input className="feature-input" placeholder="Origin event name" value={fields.originEvent || ''} onChange={(e) => setF('originEvent', e.target.value)} required />
              <select className="feature-select" value={fields.kind || 'central_mint'} onChange={(e) => setF('kind', e.target.value)}>
                <option value="central_mint">Central Event Mint</option>
                <option value="challenge_capture">Official 1v1 Capture</option>
              </select>
            </>
          )}
          {tab === 'opportunities' && (
            <>
              <input className="feature-input" placeholder="Opportunity title" value={fields.title || ''} onChange={(e) => setF('title', e.target.value)} required />
              <input className="feature-input" placeholder="Category (Internships, Live Projects, etc.)" value={fields.category || ''} onChange={(e) => setF('category', e.target.value)} required />
              <input className="feature-input" placeholder="Deadline" value={fields.deadline || ''} onChange={(e) => setF('deadline', e.target.value)} />
            </>
          )}
          {tab === 'events' && (
            <>
              <input className="feature-input" placeholder="Event title" value={fields.title || ''} onChange={(e) => setF('title', e.target.value)} required />
              <input className="feature-input" placeholder="Category (Debates, Workshops, etc.)" value={fields.category || ''} onChange={(e) => setF('category', e.target.value)} required />
              <input className="feature-input" placeholder="Date & time" value={fields.date || ''} onChange={(e) => setF('date', e.target.value)} required />
              <input className="feature-input" placeholder="Venue" value={fields.venue || ''} onChange={(e) => setF('venue', e.target.value)} />
            </>
          )}
          {tab === 'mentors' && (
            <>
              <input className="feature-input" placeholder="Verified opted-in mentor name" value={fields.name || ''} onChange={(e) => setF('name', e.target.value)} required />
              <input className="feature-input" placeholder="Expertise" value={fields.expertise || ''} onChange={(e) => setF('expertise', e.target.value)} required />
            </>
          )}
          {tab === 'resources' && (
            <>
              <input className="feature-input" placeholder="Resource title" value={fields.title || ''} onChange={(e) => setF('title', e.target.value)} required />
              <input className="feature-input" placeholder="Category" value={fields.category || ''} onChange={(e) => setF('category', e.target.value)} required />
              <input className="feature-input" type="url" placeholder="https://..." value={fields.url || ''} onChange={(e) => setF('url', e.target.value)} required />
            </>
          )}
          {tab === 'chapters' && (
            <>
              <input className="feature-input" placeholder="University / College chapter name" value={fields.name || ''} onChange={(e) => setF('name', e.target.value)} required />
              <input className="feature-input" placeholder="Coordinator" value={fields.coordinator || ''} onChange={(e) => setF('coordinator', e.target.value)} />
            </>
          )}
          {tab === 'impact' && (
            <>
              <input className="feature-input" placeholder="Campaign name" value={fields.title || ''} onChange={(e) => setF('title', e.target.value)} required />
              <input className="feature-input" type="number" min={0} placeholder="Verified volunteer hours" value={fields.verifiedHours || 0} onChange={(e) => setF('verifiedHours', Number(e.target.value))} />
            </>
          )}

          <button type="submit" className="btn-primary" style={{ justifySelf: 'start' }}>
            {tab === 'certificates' ? <ShieldCheck size={14} /> : <PlusCircle size={14} />} Publish Record
          </button>
        </form>

        {status && <div className="drawer-notice" style={{ marginBottom: 0 }}>{status}</div>}
      </div>
    </div>
  );
}
