import React from 'react';
import { QrCode as QrIcon, MapPin, AlertTriangle } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function QRCode() {
  const { pharmacy } = useApp();

  return (
    <div style={{ maxWidth: '720px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div>
        <h1 style={{ fontSize: '1.55rem', marginBottom: '4px' }}>Store QR Poster Preview</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
          In-store counter poster preview for customers to scan and view pharmacy credentials and stock.
        </p>
      </div>

      <div className="demo-banner">
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <AlertTriangle size={18} />
          <span>PLACEHOLDER QR CODE — Temporary demo graphic until the production domain exists.</span>
        </div>
      </div>

      <div
        className="card"
        style={{
          maxWidth: '440px',
          margin: '0 auto',
          width: '100%',
          textAlign: 'center',
          padding: '32px 24px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '16px',
          border: '2px solid var(--brand-primary)',
        }}
      >
        <span className="badge badge-info">Demo Poster Preview</span>
        <h2 style={{ fontSize: '1.45rem' }}>{pharmacy.name}</h2>
        <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
          <MapPin size={15} style={{ color: 'var(--brand-teal)', flexShrink: 0 }} />
          <span>{pharmacy.addressLine1}, Chinhat, Lucknow</span>
        </p>

        {/* Crisp deterministic SVG demo QR matrix */}
        <div
          style={{
            padding: '16px',
            backgroundColor: '#FFFFFF',
            borderRadius: 'var(--radius-md)',
            border: '1px solid #E2E8F0',
          }}
        >
          <svg width="176" height="176" viewBox="0 0 21 21" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Demo placeholder QR code">
            <rect width="21" height="21" fill="#FFFFFF" />
            {/* Finder patterns */}
            <path d="M1 1h7v7H1V1zm1 1v5h5V2H2zm1 1h3v3H3V3z" fill="#173B64" />
            <path d="M13 1h7v7h-7V1zm1 1v5h5V2h-5zm1 1h3v3h-3V3z" fill="#173B64" />
            <path d="M1 13h7v7H1v-7zm1 1v5h5v-5H2zm1 1h3v3H3v-3z" fill="#173B64" />
            {/* Sample data modules */}
            <rect x="9" y="2" width="1" height="1" fill="#172435" />
            <rect x="11" y="2" width="1" height="2" fill="#172435" />
            <rect x="9" y="5" width="2" height="1" fill="#13877F" />
            <rect x="10" y="7" width="1" height="2" fill="#172435" />
            <rect x="2" y="9" width="2" height="1" fill="#172435" />
            <rect x="5" y="10" width="3" height="1" fill="#13877F" />
            <rect x="9" y="10" width="2" height="2" fill="#173B64" />
            <rect x="13" y="9" width="2" height="1" fill="#172435" />
            <rect x="16" y="10" width="3" height="1" fill="#172435" />
            <rect x="12" y="12" width="2" height="2" fill="#13877F" />
            <rect x="15" y="13" width="1" height="3" fill="#172435" />
            <rect x="17" y="12" width="2" height="2" fill="#172435" />
            <rect x="10" y="15" width="2" height="2" fill="#172435" />
            <rect x="13" y="17" width="3" height="2" fill="#173B64" />
            <rect x="17" y="16" width="2" height="3" fill="#13877F" />
          </svg>
        </div>

        <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '6px' }}>
          <QrIcon size={14} />
          <span>Scan to view pharmacy info & sample stock (Placeholder URL)</span>
        </div>
      </div>
    </div>
  );
}
