import React from 'react';
import { FileText, AlertTriangle, MapPin } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function LicenceManagement() {
  const { pharmacy } = useApp();

  const licenceCards = [
    {
      title: 'Retail Drug Licence (Form 20)',
      number: pharmacy.licenceNumber,
      holder: pharmacy.licenceHolder,
      validity: pharmacy.licenceValidity,
      status: 'Pending Verification',
    },
    {
      title: 'Retail Drug Licence (Form 21)',
      number: pharmacy.licenceNumber,
      holder: pharmacy.licenceHolder,
      validity: pharmacy.licenceValidity,
      status: 'Pending Verification',
    },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div>
        <h1 style={{ fontSize: '1.55rem', marginBottom: '4px' }}>Licence Management</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
          Drug licence records with pending-verification indicators. No credentials are fabricated.
        </p>
      </div>

      <div className="demo-banner">
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <AlertTriangle size={18} />
          <span>Licence verification requires backend document upload and owner sign-off in Phase 2.</span>
        </div>
      </div>

      <div className="grid-2">
        {licenceCards.map((lic) => (
          <div key={lic.title} className="card" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <FileText size={20} style={{ color: 'var(--brand-primary)' }} />
                <h2 style={{ fontSize: '1.1rem' }}>{lic.title}</h2>
              </div>
              <span className="badge badge-warning">{lic.status}</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.9rem' }}>
              <div>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.78rem', display: 'block' }}>Licence Number</span>
                <strong>{lic.number}</strong>
              </div>
              <div>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.78rem', display: 'block' }}>Licence Holder</span>
                <strong>{lic.holder}</strong>
              </div>
              <div>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.78rem', display: 'block' }}>Validity</span>
                <strong>{lic.validity}</strong>
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '6px', color: 'var(--text-secondary)' }}>
                <MapPin size={15} style={{ flexShrink: 0, marginTop: '3px', color: 'var(--brand-teal)' }} />
                <span>{pharmacy.fullAddress}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
