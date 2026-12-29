import React from 'react';
import { CheckCircle2, Info, AlertTriangle, X } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function Toast() {
  const { toasts, removeToast } = useApp();

  if (toasts.length === 0) return null;

  const getIcon = (type) => {
    if (type === 'success') return <CheckCircle2 size={18} />;
    if (type === 'warning') return <AlertTriangle size={18} />;
    return <Info size={18} />;
  };

  const getColors = (type) => {
    if (type === 'success') {
      return { bg: 'var(--status-success-bg)', color: 'var(--status-success)', border: 'var(--status-success)' };
    }
    if (type === 'warning') {
      return { bg: 'var(--status-warning-bg)', color: 'var(--status-warning)', border: 'var(--status-warning)' };
    }
    return { bg: 'var(--bg-elevated)', color: 'var(--brand-teal)', border: 'var(--border-strong)' };
  };

  return (
    <div
      style={{
        position: 'fixed',
        top: '88px',
        right: '20px',
        zIndex: 1200,
        display: 'flex',
        flexDirection: 'column',
        gap: '10px',
        maxWidth: '380px',
        width: 'calc(100vw - 40px)',
      }}
      role="status"
      aria-live="polite"
    >
      {toasts.map((toast) => {
        const colors = getColors(toast.type);
        return (
          <div
            key={toast.id}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '12px',
              padding: '12px 16px',
              borderRadius: 'var(--radius-md)',
              backgroundColor: 'var(--bg-surface)',
              border: `1px solid ${colors.border}`,
              boxShadow: 'var(--shadow-lg)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: colors.color }}>
              {getIcon(toast.type)}
              <span style={{ fontSize: '0.88rem', fontWeight: 500, color: 'var(--text-primary)' }}>
                {toast.message}
              </span>
            </div>
            <button
              type="button"
              onClick={() => removeToast(toast.id)}
              aria-label="Dismiss notification"
              style={{ color: 'var(--text-muted)', display: 'flex' }}
            >
              <X size={16} />
            </button>
          </div>
        );
      })}
    </div>
  );
}
