import React from 'react';
import { Cross, MapPin, Phone, Clock } from 'lucide-react';
import { useApp } from '../context/AppContext';
import './Footer.css';

export default function Footer() {
  const { t, pharmacy } = useApp();

  return (
    <footer className="footer">
      <div className="footer-overlay" aria-hidden="true" />

      <div className="container footer-inner">
        <div className="footer-left-block">
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div
              style={{
                width: '34px',
                height: '34px',
                borderRadius: '8px',
                backgroundColor: 'var(--brand-primary)',
                color: '#FFFFFF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Cross size={18} strokeWidth={2.5} />
            </div>
            <div>
              <strong style={{ fontFamily: 'var(--font-display)', fontSize: '1.12rem', display: 'block', lineHeight: 1.2 }}>
                {t.brandName}
              </strong>
              <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                {pharmacy.type} · Drug Licence (Form 20/21): {pharmacy.licenceNumber}
              </span>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '7px', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
            <div style={{ display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
              <MapPin size={16} style={{ color: 'var(--brand-teal)', flexShrink: 0, marginTop: '3px' }} />
              <span><strong>{pharmacy.fullAddress}</strong></span>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px', alignItems: 'center' }}>
              <a
                href={`tel:${pharmacy.phone.replace(/\s+/g, '')}`}
                style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: 'var(--brand-teal)', fontWeight: 600 }}
              >
                <Phone size={14} />
                <span>{pharmacy.phone}</span>
              </a>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                <Clock size={14} />
                <span>{pharmacy.openingHours}</span>
              </span>
            </div>
            <a
              href={pharmacy.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-teal btn-sm"
              style={{ width: 'fit-content', marginTop: '4px' }}
            >
              <MapPin size={14} />
              <span>Locate on Google Maps</span>
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {pharmacy.name} · Chinhat, Lucknow</span>
          <a
            href="https://jobgen.ai"
            target="_blank"
            rel="noopener noreferrer"
            className="jobgen-gold-badge"
            title="Powered by jobgen.ai"
          >
            <span className="jobgen-gold-dot" aria-hidden="true" />
            <span className="jobgen-gold-text">Powered by jobgen.ai</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
