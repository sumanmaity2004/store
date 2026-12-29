import React, { useState } from 'react';
import { Save } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function PharmacyProfile() {
  const { pharmacy, setPharmacy, addToast } = useApp();
  const [form, setForm] = useState({
    name: pharmacy.name,
    addressLine1: pharmacy.addressLine1,
    addressLine2: pharmacy.addressLine2,
    type: pharmacy.type,
    phone: pharmacy.phone,
    openingHours: pharmacy.openingHours,
  });

  const handleSave = (e) => {
    e.preventDefault();
    setPharmacy((prev) => ({
      ...prev,
      ...form,
      fullAddress: `${form.addressLine1}, ${form.addressLine2}`,
    }));
    addToast('Pharmacy profile updated in local state (UI prototype).', 'info');
  };

  return (
    <div style={{ maxWidth: '760px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div>
        <h1 style={{ fontSize: '1.55rem', marginBottom: '4px' }}>Pharmacy Profile</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
          Edit store name, premises address, and contact placeholders locally.
        </p>
      </div>

      <form className="card" onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div className="grid-2">
          <div className="form-group">
            <label className="form-label" htmlFor="prof-name">Pharmacy Name</label>
            <input
              id="prof-name"
              className="form-input"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="prof-type">Establishment Type</label>
            <input
              id="prof-type"
              className="form-input"
              value={form.type}
              onChange={(e) => setForm({ ...form, type: e.target.value })}
            />
          </div>
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="prof-addr1">Address Line 1</label>
          <input
            id="prof-addr1"
            className="form-input"
            value={form.addressLine1}
            onChange={(e) => setForm({ ...form, addressLine1: e.target.value })}
          />
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="prof-addr2">Address Line 2 (Locality, City, State, PIN)</label>
          <input
            id="prof-addr2"
            className="form-input"
            value={form.addressLine2}
            onChange={(e) => setForm({ ...form, addressLine2: e.target.value })}
          />
        </div>

        <div className="grid-2">
          <div className="form-group">
            <label className="form-label" htmlFor="prof-phone">Verified Phone</label>
            <input
              id="prof-phone"
              className="form-input"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
            />
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="prof-hours">Opening Hours</label>
            <input
              id="prof-hours"
              className="form-input"
              value={form.openingHours}
              onChange={(e) => setForm({ ...form, openingHours: e.target.value })}
            />
          </div>
        </div>

        <div>
          <button type="submit" className="btn btn-primary">
            <Save size={16} />
            <span>Update Local Profile</span>
          </button>
        </div>
      </form>
    </div>
  );
}
