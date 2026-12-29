import React from 'react';
import { Star, ExternalLink, CheckCircle2 } from 'lucide-react';
import './ReviewsMarquee.css';

const GOOGLE_MAPS_REVIEW_URL = 'https://maps.app.goo.gl/NTGEhv5dTyirxYvV6';

const LISTING_HIGHLIGHTS = [
  {
    id: 'rev-1',
    title: '4.7 / 5 Google Rating',
    tag: '41 Reviews',
    text: 'Rated 4.7 stars across 41 customer reviews on Google Maps for Chinhat, Lucknow.',
  },
  {
    id: 'rev-2',
    title: 'Wide Medicine Stock',
    tag: 'Allopathic & Generic',
    text: 'Customers highlight consistent availability of allopathic, generic, and Ayurvedic medicines.',
  },
  {
    id: 'rev-3',
    title: 'Prompt & Helpful Service',
    tag: 'Local Feedback',
    text: 'Directory listings note cooperative staff behavior and quick counter assistance.',
  },
  {
    id: 'rev-4',
    title: 'Convenient Chinhat Location',
    tag: 'Malhore Road',
    text: 'Easily accessible near Oil Depot on Malhore Road, Chinhat (226028).',
  },
  {
    id: 'rev-5',
    title: 'Extended Daily Hours',
    tag: '8:30 AM – 11:00 PM',
    text: 'Open Monday to Sunday from 8:30 AM to 11:00 PM for morning and evening visits.',
  },
  {
    id: 'rev-6',
    title: 'Medical Gear & Payments',
    tag: 'UPI · Cards · Delivery',
    text: 'Thermometers, oximeters, Accu-Chek supplies, walkers, home delivery, and UPI/NFC.',
  },
];

export default function ReviewsMarquee() {
  const doubled = [...LISTING_HIGHLIGHTS, ...LISTING_HIGHLIGHTS];

  return (
    <section className="reviews-section reveal">
      <div className="container" style={{ marginBottom: '28px' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '16px',
          }}
        >
          <div>
            <h2 className="section-title" style={{ marginBottom: '4px' }}>
              Customer Feedback · ★ 4.7 (41 Reviews)
            </h2>
            <p className="section-subtitle" style={{ fontSize: '0.94rem' }}>
              From public Google & directory listings for Sumit Medical Store.
            </p>
          </div>

          <a
            href={GOOGLE_MAPS_REVIEW_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-teal btn-sm"
            style={{ borderRadius: '999px' }}
          >
            <span>Google Maps</span>
            <ExternalLink size={14} />
          </a>
        </div>
      </div>

      {/* Left-to-right animated marquee */}
      <div className="reviews-marquee-viewport" aria-label="Customer highlights scrolling left to right">
        <div className="reviews-marquee-track">
          {doubled.map((item, idx) => (
            <a
              key={`${item.id}-${idx}`}
              href={GOOGLE_MAPS_REVIEW_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="review-marquee-card"
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
                <div style={{ display: 'flex', gap: '2px', color: '#D97706' }}>
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} size={14} fill="currentColor" />
                  ))}
                </div>
                <span className="badge badge-info">{item.tag}</span>
              </div>

              <h3 style={{ fontSize: '1.02rem', fontWeight: 700 }}>{item.title}</h3>
              <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                {item.text}
              </p>

              <div
                style={{
                  marginTop: 'auto',
                  paddingTop: '8px',
                  borderTop: '1px solid var(--border-subtle)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  fontSize: '0.76rem',
                  color: 'var(--brand-teal)',
                  fontWeight: 600,
                }}
              >
                <CheckCircle2 size={13} />
                <span>Google Maps Listing</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
