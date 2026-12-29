import React, { useState } from 'react';
import { ShoppingBag, Info, Check } from 'lucide-react';
import { useApp } from '../context/AppContext';
import Modal from './Modal';

export function getAvailabilityBadgeClass(status) {
  if (status === 'In Stock') return 'badge badge-success';
  if (status === 'Low Stock') return 'badge badge-warning';
  return 'badge badge-danger';
}

export function MedicineProductIllustration({ medicine, large = false }) {
  const name = medicine.name || '';
  const lower = name.toLowerCase();
  const form = medicine.form || (lower.includes('inhaler') ? 'Inhaler' : lower.includes('sachet') ? 'Sachet' : lower.includes('capsule') ? 'Capsule' : 'Tablet');
  const accent = medicine.accentColor || '#13877F';
  const scale = large ? 1.35 : 1;

  if (form === 'Inhaler') {
    return (
      <svg width={88 * scale} height={72 * scale} viewBox="0 0 88 72" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="30" y="10" width="22" height="36" rx="5" fill="#173B64" />
        <rect x="34" y="6" width="14" height="8" rx="2" fill={accent} />
        <path d="M30 42H52L58 58H32L30 42Z" fill="#4A8BE0" />
        <rect x="52" y="48" width="12" height="10" rx="2" fill="#CBD8E6" />
      </svg>
    );
  }

  if (form === 'Sachet') {
    return (
      <svg width={88 * scale} height={72 * scale} viewBox="0 0 88 72" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="24" y="10" width="40" height="52" rx="6" fill="#FFFFFF" stroke={accent} strokeWidth="2.5" />
        <rect x="24" y="10" width="40" height="14" rx="4" fill={accent} />
        <circle cx="44" cy="40" r="9" fill="#E6F4F1" />
        <path d="M44 34V46M38 40H50" stroke={accent} strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    );
  }

  if (form === 'Bottle') {
    return (
      <svg width={88 * scale} height={72 * scale} viewBox="0 0 88 72" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="28" y="18" width="32" height="44" rx="7" fill="#173B64" />
        <rect x="33" y="10" width="22" height="10" rx="3" fill={accent} />
        <rect x="33" y="28" width="22" height="22" rx="3" fill="#FFFFFF" />
        <rect x="42" y="33" width="4" height="12" rx="1" fill={accent} />
        <rect x="38" y="37" width="12" height="4" rx="1" fill={accent} />
      </svg>
    );
  }

  if (form === 'Capsule') {
    return (
      <svg width={96 * scale} height={72 * scale} viewBox="0 0 96 72" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="14" y="12" width="68" height="48" rx="8" fill="#FFFFFF" stroke="#CBD8E6" strokeWidth="2" />
        {[28, 48, 68].map((cx) => (
          <g key={cx}>
            <rect x={cx - 6} y="20" width="12" height="14" rx="6" fill="#173B64" />
            <rect x={cx - 6} y="27" width="12" height="7" rx="3.5" fill={accent} />
            <rect x={cx - 6} y="38" width="12" height="14" rx="6" fill="#173B64" />
            <rect x={cx - 6} y="45" width="12" height="7" rx="3.5" fill={accent} />
          </g>
        ))}
      </svg>
    );
  }

  return (
    <svg width={98 * scale} height={72 * scale} viewBox="0 0 98 72" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="13" y="12" width="72" height="48" rx="8" fill="#FFFFFF" stroke="#CBD8E6" strokeWidth="2" />
      <rect x="13" y="12" width="72" height="10" rx="4" fill={accent} opacity="0.16" />
      {[27, 42, 57, 72].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy="31" r="5.5" fill="#E6F4F1" stroke={accent} strokeWidth="1.5" />
          <line x1={cx - 3} y1="31" x2={cx + 3} y2="31" stroke={accent} strokeWidth="1.2" />
          <circle cx={cx} cy="48" r="5.5" fill="#E6F4F1" stroke={accent} strokeWidth="1.5" />
          <line x1={cx - 3} y1="48" x2={cx + 3} y2="48" stroke={accent} strokeWidth="1.2" />
        </g>
      ))}
      <text x="49" y="19" textAnchor="middle" fontSize="6" fontWeight="700" fill="#173B64">
        {(medicine.brand || 'DEMO').slice(0, 11).toUpperCase()}
      </text>
    </svg>
  );
}

export default function MedicineCard({ medicine }) {
  const { addToBag } = useApp();
  const [infoOpen, setInfoOpen] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);
  const [justAdded, setJustAdded] = useState(false);
  const isOut = medicine.availability === 'Out of Stock';

  const handleAdd = () => {
    addToBag(medicine);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1100);
  };

  const photoSrc =
    medicine.image ||
    (medicine.form === 'Inhaler'
      ? '/images/medicines/inhaler.jpg'
      : medicine.form === 'Tablet'
        ? '/images/medicines/tablets.jpg'
        : null);

  return (
    <>
      <div className="card med-card">
        <div>
          {/* Clickable Product Image Box */}
          <button
            type="button"
            className="med-card-img-wrap"
            onClick={() => setInfoOpen(true)}
            aria-label={`View demo info for ${medicine.name}`}
          >
            {photoSrc && !imgFailed ? (
              <img
                src={photoSrc}
                alt={medicine.name}
                onError={() => setImgFailed(true)}
                className="med-card-img"
              />
            ) : (
              <MedicineProductIllustration medicine={medicine} />
            )}

            <span
              className={getAvailabilityBadgeClass(medicine.availability)}
              style={{ position: 'absolute', top: '8px', right: '8px', backdropFilter: 'blur(4px)' }}
            >
              {medicine.availability === 'In Stock' && <span className="live-pulse-dot" />}
              <span>{medicine.availability}</span>
            </span>

            <span
              style={{
                position: 'absolute',
                bottom: '8px',
                left: '8px',
                fontSize: '0.68rem',
                fontWeight: 700,
                padding: '2px 7px',
                borderRadius: '999px',
                backgroundColor: 'var(--bg-surface)',
                color: medicine.schedule === 'OTC' ? 'var(--status-success)' : 'var(--brand-primary)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              {medicine.schedule || 'Rx'}
            </span>
          </button>

          {/* Title, Salt & Demo Info */}
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '6px' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 700, lineHeight: 1.3 }}>{medicine.name}</h3>
            <button
              type="button"
              onClick={() => setInfoOpen(true)}
              aria-label={`Info for ${medicine.name}`}
              style={{ color: 'var(--text-muted)', flexShrink: 0, marginTop: '2px' }}
            >
              <Info size={15} />
            </button>
          </div>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '2px' }}>
            {medicine.genericName} · {medicine.strength}
          </p>
          <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '4px' }}>
            {medicine.packSize} · {medicine.manufacturer}
          </p>
        </div>

        {/* Price & Add to Bag */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '8px',
            paddingTop: '10px',
            borderTop: '1px solid var(--border-subtle)',
          }}
        >
          <div>
            <span style={{ fontSize: '0.68rem', color: 'var(--text-muted)', display: 'block' }}>UP Demo MRP</span>
            <span style={{ fontSize: '1.12rem', fontWeight: 800, color: 'var(--brand-primary)' }}>
              ₹{Number(medicine.mrp).toFixed(2)}
            </span>
          </div>

          <button
            type="button"
            className={`btn btn-sm ${justAdded ? 'btn-primary' : 'btn-teal'}`}
            disabled={isOut}
            onClick={handleAdd}
            style={{ borderRadius: '999px' }}
          >
            {justAdded ? <Check size={14} /> : <ShoppingBag size={14} />}
            <span>{isOut ? 'Out' : justAdded ? 'Added' : 'Add to Bag'}</span>
          </button>
        </div>
      </div>

      {/* Quick Demo Info Modal */}
      <Modal isOpen={infoOpen} onClose={() => setInfoOpen(false)} title={medicine.name} maxWidth="480px">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div
            style={{
              padding: '20px',
              borderRadius: 'var(--radius-md)',
              backgroundColor: 'var(--bg-surface-alt)',
              display: 'flex',
              justifyContent: 'center',
            }}
          >
            <MedicineProductIllustration medicine={medicine} large />
          </div>

          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <span className={getAvailabilityBadgeClass(medicine.availability)}>{medicine.availability}</span>
            <span className="badge badge-neutral">{medicine.schedule || 'Rx'}</span>
            <span className="badge badge-info">Demo Data Only</span>
          </div>

          <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
            {medicine.demoSummary || 'Sample medicine entry for UI demonstration.'}
          </p>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '10px',
              padding: '12px',
              borderRadius: 'var(--radius-sm)',
              backgroundColor: 'var(--bg-surface-alt)',
              fontSize: '0.84rem',
            }}
          >
            <div>
              <span style={{ color: 'var(--text-muted)', display: 'block', fontSize: '0.74rem' }}>Generic Salt</span>
              <strong>{medicine.genericName}</strong>
            </div>
            <div>
              <span style={{ color: 'var(--text-muted)', display: 'block', fontSize: '0.74rem' }}>Strength</span>
              <strong>{medicine.strength}</strong>
            </div>
            <div>
              <span style={{ color: 'var(--text-muted)', display: 'block', fontSize: '0.74rem' }}>Pack Size</span>
              <strong>{medicine.packSize}</strong>
            </div>
            <div>
              <span style={{ color: 'var(--text-muted)', display: 'block', fontSize: '0.74rem' }}>Manufacturer</span>
              <strong>{medicine.manufacturer}</strong>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '6px' }}>
            <div>
              <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)', display: 'block' }}>Demo MRP</span>
              <strong style={{ fontSize: '1.25rem', color: 'var(--brand-primary)' }}>
                ₹{Number(medicine.mrp).toFixed(2)}
              </strong>
            </div>

            <button
              type="button"
              className="btn btn-teal"
              disabled={isOut}
              onClick={() => {
                addToBag(medicine);
                setInfoOpen(false);
              }}
            >
              <ShoppingBag size={16} />
              <span>{isOut ? 'Unavailable' : 'Add to Bag'}</span>
            </button>
          </div>
        </div>
      </Modal>
    </>
  );
}
