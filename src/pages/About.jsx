import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, ShieldCheck, Package, CreditCard, Clock, Phone, Star, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import MeetOwner from '../components/MeetOwner';

export default function About() {
  const { t, pharmacy } = useApp();

  return (
    <div className="section">
      <div className="container" style={{ maxWidth: '960px' }}>
        <div className="section-header" style={{ marginBottom: '28px' }}>
          <span className="section-eyebrow">{t.common.retailPharmacy} · ★ {pharmacy.rating}</span>
          <h1 className="section-title">{t.about.title}</h1>
          <p className="section-subtitle">{t.about.subtitle}</p>
        </div>

        <div className="grid-2" style={{ marginBottom: '20px' }}>
          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <h2 style={{ fontSize: '1.18rem' }}>Store Overview</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
              <strong>{pharmacy.name}</strong> is a retail pharmacy on Malhore Road near the oil depot in Chinhat, Lucknow.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '4px' }}>
              <span className="badge badge-info"><Clock size={12} /> {pharmacy.openingHours}</span>
              <span className="badge badge-success"><Phone size={12} /> {pharmacy.phone}</span>
              <span className="badge badge-warning"><Star size={12} /> {pharmacy.rating}</span>
            </div>
          </div>

          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--brand-teal)' }}>
              <MapPin size={18} />
              <h2 style={{ fontSize: '1.18rem' }}>Store Location</h2>
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>{pharmacy.fullAddress}</p>
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginTop: 'auto' }}>
              <a
                href={pharmacy.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-teal btn-sm"
              >
                <MapPin size={14} />
                <span>Locate on Google Maps</span>
              </a>
              <Link to="/contact" className="btn btn-outline btn-sm">
                <span>Contact Page</span>
              </Link>
            </div>
          </div>
        </div>

        <div className="grid-2">
          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--brand-teal)' }}>
              <Package size={18} />
              <h2 style={{ fontSize: '1.18rem' }}>Services & Available Gear</h2>
            </div>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '6px', paddingLeft: '18px', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
              {pharmacy.services.map((srv) => (
                <li key={srv}>{srv}</li>
              ))}
            </ul>
          </div>

          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--brand-primary)' }}>
              <CreditCard size={18} />
              <h2 style={{ fontSize: '1.18rem' }}>Payments & Visiting Info</h2>
            </div>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
              <strong>Payments:</strong> {pharmacy.payments}
            </p>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
              <strong>Busy Times:</strong> {pharmacy.busyTimes}
            </p>
            <Link to="/pharmacy-information" className="btn btn-outline btn-sm" style={{ width: 'fit-content', marginTop: 'auto' }}>
              <ShieldCheck size={14} />
              <span>Regulatory Profile</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </div>

      <MeetOwner />
    </div>
  );
}
