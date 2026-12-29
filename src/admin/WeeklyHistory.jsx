import React from 'react';
import { History, FileSpreadsheet } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function WeeklyHistory() {
  const { weeklyHistory } = useApp();

  return (
    <div style={{ maxWidth: '820px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div>
        <h1 style={{ fontSize: '1.55rem', marginBottom: '4px' }}>Weekly Update History</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
          Timeline of simulated stock spreadsheet previews in this UI prototype.
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {weeklyHistory.map((item) => (
          <div
            key={item.id}
            className="card"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '12px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
              <div
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '10px',
                  backgroundColor: 'var(--brand-teal-soft)',
                  color: 'var(--brand-teal)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <FileSpreadsheet size={20} />
              </div>
              <div>
                <div style={{ fontWeight: 600 }}>{item.fileName}</div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <History size={13} />
                  <span>{item.date} · {item.itemsCount} items · {item.uploadedBy}</span>
                </div>
              </div>
            </div>

            <span className="badge badge-neutral">{item.status}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
