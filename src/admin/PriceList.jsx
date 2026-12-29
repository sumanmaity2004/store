import React, { useState } from 'react';
import { FileText, Upload } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function PriceList() {
  const { addToast } = useApp();
  const [docInfo, setDocInfo] = useState({
    name: 'sample_retail_price_list_demo.pdf',
    status: 'Pending Owner Verification',
    size: 'Sample Preview',
  });

  const handleFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setDocInfo({
      name: file.name,
      status: 'Local Preview Loaded',
      size: `${Math.max(1, Math.round(file.size / 1024))} KB`,
    });
    addToast('Price list document selected for local UI preview.', 'info');
  };

  return (
    <div style={{ maxWidth: '780px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div>
        <h1 style={{ fontSize: '1.55rem', marginBottom: '4px' }}>Price List Document</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
          Preview and stage a published retail price list document.
        </p>
      </div>

      <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <FileText size={26} style={{ color: 'var(--brand-primary)' }} />
            <div>
              <strong>{docInfo.name}</strong>
              <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>{docInfo.size}</div>
            </div>
          </div>
          <span className="badge badge-warning">{docInfo.status}</span>
        </div>

        <div
          style={{
            padding: '28px',
            borderRadius: 'var(--radius-md)',
            backgroundColor: 'var(--bg-surface-alt)',
            border: '1px dashed var(--border-strong)',
            textAlign: 'center',
          }}
        >
          <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '12px' }}>
            Select a PDF or spreadsheet to preview how the published price list card will appear.
          </p>
          <label className="btn btn-outline btn-sm">
            <Upload size={15} />
            <span>Select Document</span>
            <input type="file" accept=".pdf,.xlsx,.csv" className="sr-only" onChange={handleFile} />
          </label>
        </div>
      </div>
    </div>
  );
}
