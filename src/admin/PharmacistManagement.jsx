import React, { useState } from 'react';
import { Upload, UserCheck, Save } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function PharmacistManagement() {
  const { pharmacy, setPharmacy, addToast } = useApp();
  const [name, setName] = useState(pharmacy.pharmacistName);
  const [regNo, setRegNo] = useState(pharmacy.pharmacistRegNo);
  const [council, setCouncil] = useState(pharmacy.pharmacistCouncil);
  const [photoPreview, setPhotoPreview] = useState(null);

  const handlePhotoChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setPhotoPreview(reader.result);
      addToast('Pharmacist photo preview loaded locally (not uploaded to a server).', 'info');
    };
    reader.readAsDataURL(file);
  };

  const handleSave = (e) => {
    e.preventDefault();
    setPharmacy((prev) => ({
      ...prev,
      pharmacistName: name,
      pharmacistRegNo: regNo,
      pharmacistCouncil: council,
    }));
    addToast('Pharmacist fields updated in local state.', 'info');
  };

  return (
    <div style={{ maxWidth: '780px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div>
        <h1 style={{ fontSize: '1.55rem', marginBottom: '4px' }}>Pharmacist Management</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
          Preview pharmacist photograph locally and manage registration fields.
        </p>
      </div>

      <form className="card" onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px', flexWrap: 'wrap' }}>
          <div
            style={{
              width: '108px',
              height: '108px',
              borderRadius: 'var(--radius-md)',
              backgroundColor: 'var(--bg-surface-alt)',
              border: '1px dashed var(--border-strong)',
              overflow: 'hidden',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--text-muted)',
            }}
          >
            {photoPreview ? (
              <img src={photoPreview} alt="Pharmacist preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            ) : (
              <UserCheck size={32} />
            )}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label className="btn btn-outline btn-sm" style={{ width: 'fit-content' }}>
              <Upload size={15} />
              <span>Select Photo Preview</span>
              <input type="file" accept="image/*" onChange={handlePhotoChange} className="sr-only" />
            </label>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              Local browser preview only — no file is uploaded to any server.
            </span>
          </div>
        </div>

        <div className="grid-2">
          <div className="form-group">
            <label className="form-label" htmlFor="pharm-name">Pharmacist Full Name</label>
            <input
              id="pharm-name"
              className="form-input"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="pharm-reg">Registration Number</label>
            <input
              id="pharm-reg"
              className="form-input"
              value={regNo}
              onChange={(e) => setRegNo(e.target.value)}
            />
          </div>
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="pharm-council">State Pharmacy Council</label>
          <input
            id="pharm-council"
            className="form-input"
            value={council}
            onChange={(e) => setCouncil(e.target.value)}
          />
        </div>

        <div>
          <button type="submit" className="btn btn-primary">
            <Save size={16} />
            <span>Save Locally</span>
          </button>
        </div>
      </form>
    </div>
  );
}
