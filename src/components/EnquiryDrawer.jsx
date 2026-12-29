import React from 'react';
import { X, ShoppingBag, Plus, Minus, Trash2, AlertTriangle, MapPin } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function EnquiryDrawer() {
  const { bagOpen, setBagOpen, enquiryBag, updateBagQty, removeFromBag, clearBag, pharmacy, addToast } = useApp();

  if (!bagOpen) return null;

  const estimatedTotal = enquiryBag.reduce((sum, item) => sum + Number(item.mrp) * item.qty, 0);

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 1150,
        backgroundColor: 'rgba(11, 18, 32, 0.55)',
        backdropFilter: 'blur(3px)',
        display: 'flex',
        justifyContent: 'flex-end',
      }}
      onClick={() => setBagOpen(false)}
      role="dialog"
      aria-modal="true"
      aria-label="Store Enquiry Bag"
    >
      <div
        style={{
          width: 'min(420px, 100vw)',
          height: '100%',
          backgroundColor: 'var(--bg-surface)',
          borderLeft: '1px solid var(--border-subtle)',
          display: 'flex',
          flexDirection: 'column',
          boxShadow: 'var(--shadow-lg)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          style={{
            padding: '18px 20px',
            borderBottom: '1px solid var(--border-subtle)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <ShoppingBag size={20} style={{ color: 'var(--brand-teal)' }} />
            <div>
              <h2 style={{ fontSize: '1.08rem', fontWeight: 700 }}>Store Enquiry Bag</h2>
              <span style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                UI Prototype · No online payment
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setBagOpen(false)}
            className="btn btn-ghost btn-sm"
            aria-label="Close Enquiry Bag"
          >
            <X size={18} />
          </button>
        </div>

        {/* Notice */}
        <div
          style={{
            padding: '10px 18px',
            backgroundColor: 'var(--status-warning-bg)',
            color: 'var(--status-warning)',
            fontSize: '0.78rem',
            fontWeight: 600,
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            borderBottom: '1px solid var(--border-subtle)',
          }}
        >
          <AlertTriangle size={15} style={{ flexShrink: 0 }} />
          <span>Sample MRP list only. Prescription medicines require valid Rx at store.</span>
        </div>

        {/* Items */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '16px 20px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {enquiryBag.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '48px 16px', color: 'var(--text-secondary)' }}>
              <ShoppingBag size={36} style={{ color: 'var(--text-muted)', margin: '0 auto 12px' }} />
              <strong style={{ display: 'block', marginBottom: '6px' }}>Your enquiry bag is empty</strong>
              <p style={{ fontSize: '0.86rem' }}>
                Add medicines from the Medicine Stock directory to prepare a store enquiry list.
              </p>
            </div>
          ) : (
            enquiryBag.map((item) => (
              <div
                key={item.id}
                style={{
                  padding: '12px',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border-subtle)',
                  backgroundColor: 'var(--bg-surface-alt)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  gap: '12px',
                }}
              >
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontWeight: 600, fontSize: '0.92rem' }}>{item.name}</div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    {item.genericName} · {item.packSize}
                  </div>
                  <div style={{ fontWeight: 700, color: 'var(--brand-primary)', marginTop: '4px', fontSize: '0.88rem' }}>
                    ₹{(Number(item.mrp) * item.qty).toFixed(2)}
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', justifyContent: 'space-between' }}>
                  <button
                    type="button"
                    onClick={() => removeFromBag(item.id)}
                    aria-label={`Remove ${item.name}`}
                    style={{ color: 'var(--text-muted)' }}
                  >
                    <Trash2 size={15} />
                  </button>

                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '8px',
                      backgroundColor: 'var(--bg-surface)',
                      border: '1px solid var(--border-strong)',
                      borderRadius: 'var(--radius-sm)',
                      padding: '3px 6px',
                    }}
                  >
                    <button type="button" onClick={() => updateBagQty(item.id, -1)} aria-label="Decrease quantity">
                      <Minus size={13} />
                    </button>
                    <span style={{ fontSize: '0.84rem', fontWeight: 600, minWidth: '16px', textAlign: 'center' }}>
                      {item.qty}
                    </span>
                    <button type="button" onClick={() => updateBagQty(item.id, 1)} aria-label="Increase quantity">
                      <Plus size={13} />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {enquiryBag.length > 0 && (
          <div
            style={{
              padding: '16px 20px',
              borderTop: '1px solid var(--border-subtle)',
              backgroundColor: 'var(--bg-surface)',
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Estimated Sample MRP</span>
              <strong style={{ fontSize: '1.2rem', color: 'var(--brand-primary)' }}>
                ₹{estimatedTotal.toFixed(2)}
              </strong>
            </div>

            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <MapPin size={13} style={{ color: 'var(--brand-teal)', flexShrink: 0 }} />
              <span>Pickup / Enquiry at {pharmacy.addressLine1}, Chinhat</span>
            </div>

            <div style={{ display: 'flex', gap: '8px' }}>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={clearBag}
              >
                Clear
              </button>
              <button
                type="button"
                className="btn btn-teal"
                style={{ flex: 1 }}
                onClick={() => {
                  addToast('UI Prototype: Enquiry summary prepared locally (no order/payment API connected).', 'info');
                  setBagOpen(false);
                }}
              >
                Prepare Store Enquiry (Demo)
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
