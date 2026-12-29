import React, { useMemo, useState } from 'react';
import { Plus, Search, Pencil, Trash2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import Modal from '../components/Modal';
import { getAvailabilityBadgeClass } from '../components/MedicineCard';

const EMPTY_MED = {
  name: '',
  brand: '',
  genericName: '',
  manufacturer: '',
  strength: '',
  packSize: '',
  availability: 'In Stock',
  mrp: '',
  category: 'General',
};

export default function MedicineManagement() {
  const { medicines, setMedicines, addToast } = useApp();
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_MED);
  const [errors, setErrors] = useState({});

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return medicines;
    return medicines.filter(
      (m) =>
        m.name.toLowerCase().includes(q) ||
        m.brand.toLowerCase().includes(q) ||
        m.genericName.toLowerCase().includes(q)
    );
  }, [medicines, search]);

  const openAdd = () => {
    setEditingId(null);
    setForm(EMPTY_MED);
    setErrors({});
    setModalOpen(true);
  };

  const openEdit = (med) => {
    setEditingId(med.id);
    setForm({ ...med, mrp: String(med.mrp) });
    setErrors({});
    setModalOpen(true);
  };

  const handleDelete = (id) => {
    setMedicines((prev) => prev.filter((m) => m.id !== id));
    addToast('Sample item removed from local state.', 'info');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = 'Medicine name is required.';
    if (!form.brand.trim()) nextErrors.brand = 'Brand is required.';
    if (!form.genericName.trim()) nextErrors.genericName = 'Generic name is required.';
    if (!form.mrp || Number.isNaN(Number(form.mrp)) || Number(form.mrp) <= 0) {
      nextErrors.mrp = 'Enter a valid MRP.';
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const payload = {
      ...form,
      mrp: Number(form.mrp),
      manufacturer: form.manufacturer.trim() || 'Sample Pharma',
      strength: form.strength.trim() || 'Standard',
      packSize: form.packSize.trim() || '10 Units',
    };

    if (editingId) {
      setMedicines((prev) => prev.map((m) => (m.id === editingId ? { ...payload, id: editingId } : m)));
      addToast('Medicine updated in local prototype state.', 'info');
    } else {
      setMedicines((prev) => [{ ...payload, id: `med-${Date.now()}` }, ...prev]);
      addToast('New sample medicine added to local state.', 'info');
    }
    setModalOpen(false);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <h1 style={{ fontSize: '1.55rem', marginBottom: '4px' }}>Medicine Inventory Management</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
            Add, edit, or update stock status in local React state (Demo Data).
          </p>
        </div>
        <button type="button" className="btn btn-primary" onClick={openAdd}>
          <Plus size={16} />
          <span>Add Medicine</span>
        </button>
      </div>

      <div className="card" style={{ padding: '14px' }}>
        <div style={{ position: 'relative' }}>
          <Search
            size={17}
            style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }}
          />
          <input
            type="text"
            className="form-input"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search medicines by name, brand, or generic..."
            style={{ paddingLeft: '38px' }}
          />
        </div>
      </div>

      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '760px', textAlign: 'left', fontSize: '0.88rem' }}>
            <thead>
              <tr style={{ backgroundColor: 'var(--bg-surface-alt)', borderBottom: '1px solid var(--border-subtle)', color: 'var(--text-secondary)', fontSize: '0.76rem', textTransform: 'uppercase' }}>
                <th style={{ padding: '12px 16px' }}>Medicine</th>
                <th style={{ padding: '12px 14px' }}>Brand</th>
                <th style={{ padding: '12px 14px' }}>Generic</th>
                <th style={{ padding: '12px 14px' }}>Strength</th>
                <th style={{ padding: '12px 14px' }}>Status</th>
                <th style={{ padding: '12px 14px' }}>MRP (₹)</th>
                <th style={{ padding: '12px 16px', textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((med) => (
                <tr key={med.id} style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                  <td style={{ padding: '12px 16px', fontWeight: 600 }}>{med.name}</td>
                  <td style={{ padding: '12px 14px' }}>{med.brand}</td>
                  <td style={{ padding: '12px 14px', color: 'var(--text-secondary)' }}>{med.genericName}</td>
                  <td style={{ padding: '12px 14px' }}>{med.strength}</td>
                  <td style={{ padding: '12px 14px' }}>
                    <span className={getAvailabilityBadgeClass(med.availability)}>{med.availability}</span>
                  </td>
                  <td style={{ padding: '12px 14px', fontWeight: 600 }}>₹{Number(med.mrp).toFixed(2)}</td>
                  <td style={{ padding: '12px 16px', textAlign: 'right' }}>
                    <div style={{ display: 'inline-flex', gap: '6px' }}>
                      <button type="button" className="btn btn-outline btn-sm" onClick={() => openEdit(med)} aria-label={`Edit ${med.name}`}>
                        <Pencil size={14} />
                      </button>
                      <button type="button" className="btn btn-outline btn-sm" onClick={() => handleDelete(med.id)} aria-label={`Delete ${med.name}`}>
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editingId ? 'Edit Medicine' : 'Add Sample Medicine'}>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div className="form-group">
            <label className="form-label" htmlFor="med-name">Medicine Name</label>
            <input id="med-name" className="form-input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            {errors.name && <span className="form-error">{errors.name}</span>}
          </div>

          <div className="grid-2">
            <div className="form-group">
              <label className="form-label" htmlFor="med-brand">Brand</label>
              <input id="med-brand" className="form-input" value={form.brand} onChange={(e) => setForm({ ...form, brand: e.target.value })} />
              {errors.brand && <span className="form-error">{errors.brand}</span>}
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="med-generic">Generic Name</label>
              <input id="med-generic" className="form-input" value={form.genericName} onChange={(e) => setForm({ ...form, genericName: e.target.value })} />
              {errors.genericName && <span className="form-error">{errors.genericName}</span>}
            </div>
          </div>

          <div className="grid-2">
            <div className="form-group">
              <label className="form-label" htmlFor="med-mfg">Manufacturer</label>
              <input id="med-mfg" className="form-input" value={form.manufacturer} onChange={(e) => setForm({ ...form, manufacturer: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="med-strength">Strength</label>
              <input id="med-strength" className="form-input" value={form.strength} onChange={(e) => setForm({ ...form, strength: e.target.value })} />
            </div>
          </div>

          <div className="grid-3">
            <div className="form-group">
              <label className="form-label" htmlFor="med-pack">Pack Size</label>
              <input id="med-pack" className="form-input" value={form.packSize} onChange={(e) => setForm({ ...form, packSize: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="med-avail">Availability</label>
              <select id="med-avail" className="form-select" value={form.availability} onChange={(e) => setForm({ ...form, availability: e.target.value })}>
                <option value="In Stock">In Stock</option>
                <option value="Low Stock">Low Stock</option>
                <option value="Out of Stock">Out of Stock</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="med-mrp">MRP (₹)</label>
              <input id="med-mrp" type="number" step="0.01" className="form-input" value={form.mrp} onChange={(e) => setForm({ ...form, mrp: e.target.value })} />
              {errors.mrp && <span className="form-error">{errors.mrp}</span>}
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '6px' }}>
            <button type="button" className="btn btn-outline" onClick={() => setModalOpen(false)}>Cancel</button>
            <button type="submit" className="btn btn-primary">{editingId ? 'Save Changes' : 'Add Item'}</button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
