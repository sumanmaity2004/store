import React, { useState } from 'react';
import { MapPin, Phone, Clock, Send, AlertCircle, ExternalLink, CreditCard, Star } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function Contact() {
  const { t, pharmacy, addToast } = useApp();
  const [form, setForm] = useState({ name: '', phone: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submittedPreview, setSubmittedPreview] = useState(null);

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!form.phone.trim() || form.phone.trim().length < 10) {
      nextErrors.phone = 'Enter a valid 10-digit phone number.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Enter at least 10 characters.';
    }
    return nextErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmittedPreview({ ...form, timestamp: new Date().toLocaleTimeString() });
    setForm({ name: '', phone: '', message: '' });
    addToast('Validated locally (UI prototype — no server connected).', 'info');
  };

  const mapQuery = encodeURIComponent('Sumit Medical Store, Malhore Road, Chinhat, Lucknow, Uttar Pradesh 226028');

  return (
    <div className="section">
      <div className="container">
        <div className="section-header" style={{ marginBottom: '28px' }}>
          <span className="section-eyebrow">Chinhat, Lucknow · ★ {pharmacy.rating}</span>
          <h1 className="section-title">{t.contact.title}</h1>
        </div>

        <div className="grid-2">
          {/* Store Details & Direct Google Maps Locate */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' }}>
                <h2 style={{ fontSize: '1.22rem' }}>{pharmacy.name}</h2>
                <span className="badge badge-warning"><Star size={12} /> {pharmacy.rating}</span>
              </div>

              <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start', fontSize: '0.92rem' }}>
                <MapPin size={18} style={{ color: 'var(--brand-teal)', flexShrink: 0, marginTop: '2px' }} />
                <span><strong>{pharmacy.fullAddress}</strong></span>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                <a href={`tel:${pharmacy.phone.replace(/\s+/g, '')}`} className="badge badge-success">
                  <Phone size={12} /> {pharmacy.phone}
                </a>
                <span className="badge badge-info"><Clock size={12} /> {pharmacy.openingHours}</span>
              </div>

              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                {pharmacy.hoursNote} {pharmacy.busyTimes}.
              </p>

              <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <CreditCard size={15} style={{ color: 'var(--brand-primary)', flexShrink: 0 }} />
                <span>{pharmacy.payments}</span>
              </div>
            </div>

            <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
              <div
                style={{
                  padding: '12px 16px',
                  borderBottom: '1px solid var(--border-subtle)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: '10px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.84rem', fontWeight: 600 }}>
                  <MapPin size={15} style={{ color: 'var(--brand-teal)', flexShrink: 0 }} />
                  <span>{pharmacy.addressLine1}, Chinhat</span>
                </div>

                <a
                  href={pharmacy.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-teal btn-sm"
                >
                  <span>Locate on Google Maps</span>
                  <ExternalLink size={14} />
                </a>
              </div>
              <iframe
                title="Sumit Medical Store Location Map"
                src={`https://maps.google.com/maps?q=${mapQuery}&t=&z=16&ie=UTF8&iwloc=&output=embed`}
                width="100%"
                height="280"
                style={{ border: 0, display: 'block' }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Enquiry Form */}
          <div className="card">
            <h2 style={{ fontSize: '1.2rem', marginBottom: '4px' }}>{t.contact.formTitle}</h2>
            <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', marginBottom: '18px' }}>
              {t.contact.formNote}
            </p>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }} noValidate>
              <div className="form-group">
                <label className="form-label" htmlFor="contact-name">Name</label>
                <input
                  id="contact-name"
                  type="text"
                  className="form-input"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your full name"
                />
                {errors.name && <span className="form-error">{errors.name}</span>}
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="contact-phone">Phone</label>
                <input
                  id="contact-phone"
                  type="tel"
                  className="form-input"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="10-digit mobile number"
                />
                {errors.phone && <span className="form-error">{errors.phone}</span>}
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="contact-msg">Message</label>
                <textarea
                  id="contact-msg"
                  rows="4"
                  className="form-textarea"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Store directions or general enquiry..."
                />
                {errors.message && <span className="form-error">{errors.message}</span>}
              </div>

              <button type="submit" className="btn btn-primary">
                <Send size={16} />
                <span>Validate Enquiry (UI Only)</span>
              </button>
            </form>

            {submittedPreview && (
              <div
                style={{
                  marginTop: '16px',
                  padding: '12px',
                  borderRadius: 'var(--radius-sm)',
                  backgroundColor: 'var(--bg-surface-alt)',
                  fontSize: '0.84rem',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 600 }}>
                  <AlertCircle size={15} style={{ color: 'var(--brand-teal)' }} />
                  <span>Validated locally ({submittedPreview.timestamp}) — {submittedPreview.name}</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
