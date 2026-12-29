import React from 'react';
import { ShoppingBag } from 'lucide-react';
import { getAvailabilityBadgeClass } from './MedicineCard';
import { useApp } from '../context/AppContext';

export default function MedicineTable({ medicines }) {
  const { addToBag } = useApp();

  return (
    <div
      className="card"
      style={{
        padding: 0,
        overflow: 'hidden',
      }}
    >
      <div style={{ overflowX: 'auto' }}>
        <table
          style={{
            width: '100%',
            borderCollapse: 'collapse',
            minWidth: '880px',
            textAlign: 'left',
            fontSize: '0.9rem',
          }}
        >
          <thead>
            <tr
              style={{
                backgroundColor: 'var(--bg-surface-alt)',
                borderBottom: '1px solid var(--border-subtle)',
                color: 'var(--text-secondary)',
                fontSize: '0.78rem',
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
              }}
            >
              <th style={{ padding: '14px 18px' }}>Medicine Name</th>
              <th style={{ padding: '14px 16px' }}>Brand</th>
              <th style={{ padding: '14px 16px' }}>Generic Name</th>
              <th style={{ padding: '14px 16px' }}>Manufacturer</th>
              <th style={{ padding: '14px 16px' }}>Strength</th>
              <th style={{ padding: '14px 16px' }}>Pack Size</th>
              <th style={{ padding: '14px 16px' }}>Availability</th>
              <th style={{ padding: '14px 16px', textAlign: 'right' }}>UP Demo MRP</th>
              <th style={{ padding: '14px 18px', textAlign: 'right' }}>Bag</th>
            </tr>
          </thead>
          <tbody>
            {medicines.map((med) => {
              const isOut = med.availability === 'Out of Stock';
              return (
                <tr key={med.id} className="med-table-row">
                  <td style={{ padding: '14px 18px', fontWeight: 600 }}>{med.name}</td>
                  <td style={{ padding: '14px 16px', color: 'var(--text-secondary)' }}>{med.brand}</td>
                  <td style={{ padding: '14px 16px', color: 'var(--text-secondary)' }}>{med.genericName}</td>
                  <td style={{ padding: '14px 16px', color: 'var(--text-secondary)' }}>{med.manufacturer}</td>
                  <td style={{ padding: '14px 16px' }}>{med.strength}</td>
                  <td style={{ padding: '14px 16px', color: 'var(--text-secondary)' }}>{med.packSize}</td>
                  <td style={{ padding: '14px 16px' }}>
                    <span className={getAvailabilityBadgeClass(med.availability)}>{med.availability}</span>
                  </td>
                  <td style={{ padding: '14px 16px', textAlign: 'right', fontWeight: 700, color: 'var(--brand-primary)' }}>
                    ₹{Number(med.mrp).toFixed(2)}
                  </td>
                  <td style={{ padding: '14px 18px', textAlign: 'right' }}>
                    <button
                      type="button"
                      className="btn btn-teal btn-sm"
                      disabled={isOut}
                      onClick={() => addToBag(med)}
                      style={{ borderRadius: '999px' }}
                    >
                      <ShoppingBag size={13} />
                      <span>{isOut ? 'Out' : 'Add'}</span>
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
