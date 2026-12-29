import React from 'react';
import { MapPin, Phone } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function MeetOwner() {
  const { pharmacy } = useApp();

  return (
    <section
      className="reveal"
      style={{
        width: '100%',
        backgroundColor: 'var(--bg-surface)',
        borderTop: '1px solid var(--border-subtle)',
        borderBottom: '1px solid var(--border-subtle)',
        padding: '84px 0',
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '48px',
            alignItems: 'center',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <div
              style={{
                borderRadius: 'var(--radius-xl)',
                overflow: 'hidden',
                aspectRatio: '4 / 4.2',
                maxHeight: '460px',
                backgroundColor: 'var(--bg-surface-alt)',
                border: '1px solid var(--border-subtle)',
                boxShadow: 'var(--shadow-md)',
              }}
            >
              <img
                src="/images/owner-portrait.jpg"
                alt="Sumit, Owner of Sumit Medical Store"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  objectPosition: 'top center',
                  display: 'block',
                }}
              />
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <h2 style={{ fontSize: 'clamp(1.75rem, 3vw, 2.35rem)', fontWeight: 800, marginBottom: '2px' }}>
              Meet Sumit
            </h2>
            <p style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--brand-teal)' }}>
              Founder & Owner · {pharmacy.name} · B.Pharm (2022)
            </p>

            <p style={{ fontSize: '1rem', color: 'var(--text-secondary)', lineHeight: 1.7 }}>
              Having completed his Bachelor of Pharmacy (B.Pharm) in 2022, Sumit leads Sumit Medical Store with a focus on genuine medicines, transparent MRP billing, and dependable neighbourhood care in Chinhat, Lucknow.
            </p>

            <blockquote
              style={{
                borderLeft: '3px solid var(--brand-teal)',
                paddingLeft: '14px',
                fontStyle: 'italic',
                color: 'var(--text-primary)',
                fontSize: '0.96rem',
                lineHeight: 1.6,
              }}
            >
              &ldquo;Every prescription deserves clear guidance, authentic stock, and fair pricing — right here in our neighbourhood.&rdquo;
            </blockquote>

            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '16px', fontSize: '0.88rem', color: 'var(--text-muted)', paddingTop: '4px' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                <MapPin size={15} style={{ color: 'var(--brand-teal)', flexShrink: 0 }} />
                <span>{pharmacy.addressLine1}, Chinhat</span>
              </span>
              <a
                href={`tel:${pharmacy.phone.replace(/\s+/g, '')}`}
                style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: 'var(--brand-teal)', fontWeight: 600 }}
              >
                <Phone size={15} />
                <span>{pharmacy.phone}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
