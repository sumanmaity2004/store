import React from 'react';
import { CheckCircle2, Clock, AlertOctagon } from 'lucide-react';
import { useApp } from '../context/AppContext';

const STATUS_CYCLE = ['Verified', 'Pending', 'Overdue'];

export default function Compliance() {
  const { compliance, setCompliance, addToast } = useApp();

  const cycleStatus = (id) => {
    setCompliance((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        const idx = STATUS_CYCLE.indexOf(item.status);
        const nextStatus = STATUS_CYCLE[(idx + 1) % STATUS_CYCLE.length];
        addToast(`Checklist item marked as "${nextStatus}" in local state.`, 'info');
        return { ...item, status: nextStatus };
      })
    );
  };

  const renderBadge = (status) => {
    if (status === 'Verified') {
      return (
        <span className="badge badge-success">
          <CheckCircle2 size={13} />
          <span>Verified</span>
        </span>
      );
    }
    if (status === 'Overdue') {
      return (
        <span className="badge badge-danger">
          <AlertOctagon size={13} />
          <span>Overdue</span>
        </span>
      );
    }
    return (
      <span className="badge badge-warning">
        <Clock size={13} />
        <span>Pending</span>
      </span>
    );
  };

  return (
    <div style={{ maxWidth: '860px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div>
        <h1 style={{ fontSize: '1.55rem', marginBottom: '4px' }}>Compliance Checklist</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
          Track Verified, Pending, and Overdue pharmacy compliance items. Click any status button to toggle locally.
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {compliance.map((item) => (
          <div
            key={item.id}
            className="card"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '14px',
            }}
          >
            <div>
              <h2 style={{ fontSize: '1.02rem', marginBottom: '4px' }}>{item.title}</h2>
              <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>{item.detail}</p>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              {renderBadge(item.status)}
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => cycleStatus(item.id)}
              >
                Cycle Status
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
