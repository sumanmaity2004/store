import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FileCheck2,
  UserCheck,
  MapPin,
  ShieldCheck,
  ArrowRight,
  ChevronDown,
  PackageSearch,
  Search,
  Stethoscope,
  Clock,
  QrCode,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { DEMO_FAQS } from '../data/demoFAQs';
import Hero from '../components/Hero';
import MedicineCard from '../components/MedicineCard';
import MeetOwner from '../components/MeetOwner';
import ReviewsMarquee from '../components/ReviewsMarquee';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function Home() {
  useScrollReveal();
  const { t, lang, pharmacy, medicines } = useApp();
  const [openFaqId, setOpenFaqId] = useState(DEMO_FAQS[0].id);
  const [faqQuery, setFaqQuery] = useState('');

  const featuredMedicines = medicines.slice(0, 8);
  const filteredFaqs = DEMO_FAQS.filter((faq) => {
    const q = faqQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      faq.question.toLowerCase().includes(q) ||
      faq.answer.toLowerCase().includes(q) ||
      faq.questionHi.toLowerCase().includes(q)
    );
  });

  const categories = [
    { label: 'Analgesic / Antipyretic', short: 'Fever & Pain', img: '/images/medicines/tablets.jpg' },
    { label: 'Antibiotic (Rx)', short: 'Antibiotics', img: '/images/categories/antibiotics.jpg' },
    { label: 'Cardiovascular (Rx)', short: 'Heart Care', img: '/images/categories/heart.jpg' },
    { label: 'Diabetes Care (Rx)', short: 'Diabetes', img: '/images/medicines/tablets.jpg' },
    { label: 'Respiratory / Allergy', short: 'Respiratory', img: '/images/medicines/inhaler.jpg' },
    { label: 'Vitamins & Minerals', short: 'Vitamins', img: '/images/categories/vitamins.jpg' },
  ];

  return (
    <>
      <Hero />

      {/* 6-Column Square Category Cards */}
      <section className="reveal" style={{ padding: '56px 0 24px' }}>
        <div className="container">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px', flexWrap: 'wrap', gap: '8px' }}>
            <h2 className="section-title" style={{ marginBottom: 0 }}>Browse by Category</h2>
            <Link to="/medicine-stock" style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--brand-teal)' }}>
              All Categories →
            </Link>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '14px' }}>
            {categories.map((cat) => {
              return (
                <Link
                  key={cat.label}
                  to={`/medicine-stock?cat=${encodeURIComponent(cat.label)}`}
                  className="cat-card"
                  style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px', textAlign: 'center' }}
                >
                  <div
                    className="card card-hover"
                    style={{
                      width: '100%',
                      aspectRatio: '1.15 / 1',
                      padding: 0,
                      overflow: 'hidden',
                      backgroundColor: 'var(--bg-surface)',
                    }}
                  >
                    <img
                      src={cat.img}
                      alt={cat.short}
                      className="cat-card-img"
                    />
                  </div>
                  <span style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                    {cat.short}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Sample Medicines (4-column ecommerce grid) */}
      <section className="section reveal">
        <div className="container">
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '12px',
              marginBottom: '22px',
            }}
          >
            <div>
              <h2 className="section-title" style={{ marginBottom: '2px' }}>
                Popular Medicines
              </h2>
              <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)', fontWeight: 500 }}>
                {t.common.demoBadge}
              </span>
            </div>
            <Link to="/medicine-stock" className="btn btn-outline btn-sm" style={{ borderRadius: '999px' }}>
              <span>{t.common.viewAll}</span>
              <ArrowRight size={15} />
            </Link>
          </div>

          <div className="grid-4">
            {featuredMedicines.map((med) => (
              <MedicineCard key={med.id} medicine={med} />
            ))}
          </div>
        </div>
      </section>

      {/* 3 Animated Store Essential Cards with Faded Background Photos */}
      <section className="reveal" style={{ paddingBottom: '64px' }}>
        <div className="container grid-3">
          <div
            className="anim-card anim-card--mint"
            style={{ backgroundImage: "url('/images/categories/vitamins.jpg')" }}
          >
            <div className="anim-card-icon" style={{ color: 'var(--brand-teal)' }}>
              <Stethoscope size={22} />
            </div>
            <h3 style={{ fontSize: '1.18rem' }}>Medicines & Medical Gear</h3>
            <p style={{ fontSize: '0.88rem' }}>
              Allopathic, generic & Ayurvedic medicines, surgicals, oximeters, Accu-Chek supplies & walkers.
            </p>
            <Link
              to="/about"
              className="btn btn-sm"
              style={{
                width: 'fit-content',
                marginTop: 'auto',
                backgroundColor: '#E8C56E',
                color: '#0B1220',
                borderRadius: '999px',
              }}
            >
              <span>Explore Services</span>
              <ArrowRight size={14} className="anim-card-cta-arrow" />
            </Link>
          </div>

          <div
            className="anim-card anim-card--amber"
            style={{ backgroundImage: "url('/images/hero-pharmacy.png')" }}
          >
            <div className="anim-card-icon" style={{ color: 'var(--status-warning)' }}>
              <Clock size={22} />
            </div>
            <h3 style={{ fontSize: '1.18rem' }}>Hours, Delivery & Payments</h3>
            <p style={{ fontSize: '0.88rem' }}>
              {pharmacy.openingHours} · Home delivery available · UPI, Google Pay, Cards & NFC accepted.
            </p>
            <a
              href={`tel:${pharmacy.phone.replace(/\s+/g, '')}`}
              className="btn btn-sm"
              style={{
                width: 'fit-content',
                marginTop: 'auto',
                backgroundColor: '#E8C56E',
                color: '#0B1220',
                borderRadius: '999px',
              }}
            >
              <span>Call {pharmacy.phone}</span>
              <ArrowRight size={14} className="anim-card-cta-arrow" />
            </a>
          </div>

          <div
            className="anim-card anim-card--navy"
            style={{ backgroundImage: "url('/images/categories/heart.jpg')" }}
          >
            <div className="anim-card-icon" style={{ color: 'var(--brand-primary)' }}>
              <MapPin size={22} />
            </div>
            <h3 style={{ fontSize: '1.18rem' }}>Visit Our Store</h3>
            <p style={{ fontSize: '0.88rem' }}>
              {pharmacy.addressLine1}, Chinhat, Lucknow 226028 · ★ {pharmacy.rating}
            </p>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: 'auto' }}>
              <a
                href={pharmacy.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-sm"
                style={{
                  backgroundColor: '#E8C56E',
                  color: '#0B1220',
                  borderRadius: '999px',
                }}
              >
                <MapPin size={14} />
                <span>Locate on Map</span>
                <ArrowRight size={13} className="anim-card-cta-arrow" />
              </a>
              <Link
                to="/contact"
                className="btn btn-sm"
                style={{
                  borderRadius: '999px',
                  border: '1px solid rgba(255, 255, 255, 0.55)',
                  color: '#FFFFFF',
                  backgroundColor: 'rgba(11, 18, 32, 0.35)',
                }}
              >
                <span>Contact</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Flowing 3D Pharmacy Information Overview */}
      <section
        className="section reveal"
        style={{
          backgroundColor: '#0B1628',
          color: '#F3F6FA',
          borderTop: '1px solid #203149',
          borderBottom: '1px solid #203149',
          overflow: 'hidden',
        }}
      >
        <div className="container" style={{ marginBottom: '18px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
            <h2 className="section-title" style={{ color: '#F3F6FA', marginBottom: 0 }}>{t.home.overviewTitle}</h2>
            <Link to="/pharmacy-information" className="btn btn-outline btn-sm" style={{ borderColor: 'rgba(255,255,255,0.28)', color: '#F3F6FA', borderRadius: '999px' }}>
              <span>Full Compliance Page</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>

        <div className="compliance-flow-viewport">
          <div className="compliance-flow-track">
            {[
              {
                icon: FileCheck2,
                color: '#4A8BE0',
                title: 'Form 20 & 21 Licence',
                desc: 'UP FSDA retail drug licence credentials',
                badge: pharmacy.licenceNumber,
                badgeClass: 'badge-warning',
              },
              {
                icon: UserCheck,
                color: '#32B6AD',
                title: 'Registered Pharmacist',
                desc: 'Rule 65 dispensing supervision',
                badge: pharmacy.pharmacistName,
                badgeClass: 'badge-warning',
              },
              {
                icon: PackageSearch,
                color: '#60A5FA',
                title: 'Weekly Stock List',
                desc: 'Regularly refreshed medicine directory',
                badge: `${medicines.length} Demo Items`,
                badgeClass: 'badge-info',
              },
              {
                icon: ShieldCheck,
                color: '#F87171',
                title: 'Schedule H / H1 Rx',
                desc: 'Dispensed strictly against valid Rx',
                badge: 'Valid Rx Required',
                badgeClass: 'badge-danger',
              },
              {
                icon: MapPin,
                color: '#E8C56E',
                title: 'Licensed Premises',
                desc: 'E Malhore Road, Chinhat, Lucknow',
                badge: 'PIN 226028',
                badgeClass: 'badge-success',
              },
              {
                icon: QrCode,
                color: '#34D399',
                title: 'Counter QR Display',
                desc: 'Scannable UP FSDA compliance portal',
                badge: 'QR Poster Ready',
                badgeClass: 'badge-success',
              },
            ]
              .concat([
                {
                  icon: FileCheck2,
                  color: '#4A8BE0',
                  title: 'Form 20 & 21 Licence',
                  desc: 'UP FSDA retail drug licence credentials',
                  badge: pharmacy.licenceNumber,
                  badgeClass: 'badge-warning',
                },
                {
                  icon: UserCheck,
                  color: '#32B6AD',
                  title: 'Registered Pharmacist',
                  desc: 'Rule 65 dispensing supervision',
                  badge: pharmacy.pharmacistName,
                  badgeClass: 'badge-warning',
                },
                {
                  icon: PackageSearch,
                  color: '#60A5FA',
                  title: 'Weekly Stock List',
                  desc: 'Regularly refreshed medicine directory',
                  badge: `${medicines.length} Demo Items`,
                  badgeClass: 'badge-info',
                },
                {
                  icon: ShieldCheck,
                  color: '#F87171',
                  title: 'Schedule H / H1 Rx',
                  desc: 'Dispensed strictly against valid Rx',
                  badge: 'Valid Rx Required',
                  badgeClass: 'badge-danger',
                },
                {
                  icon: MapPin,
                  color: '#E8C56E',
                  title: 'Licensed Premises',
                  desc: 'E Malhore Road, Chinhat, Lucknow',
                  badge: 'PIN 226028',
                  badgeClass: 'badge-success',
                },
                {
                  icon: QrCode,
                  color: '#34D399',
                  title: 'Counter QR Display',
                  desc: 'Scannable UP FSDA compliance portal',
                  badge: 'QR Poster Ready',
                  badgeClass: 'badge-success',
                },
              ])
              .map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div
                    key={`${item.title}-${idx}`}
                    className="compliance-anim-card"
                    style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}
                  >
                    <div className="compliance-icon-pill" style={{ color: item.color }}>
                      <Icon size={21} />
                    </div>
                    <h3 style={{ fontSize: '1.05rem', color: '#F3F6FA' }}>{item.title}</h3>
                    <p style={{ fontSize: '0.82rem', color: '#9FB0C7', lineHeight: 1.45 }}>{item.desc}</p>
                    <span className={`badge ${item.badgeClass}`} style={{ width: 'fit-content', marginTop: 'auto' }}>
                      {item.badge}
                    </span>
                  </div>
                );
              })}
          </div>
        </div>
      </section>

      {/* End-to-End 3 Easy Steps & Medical Gear Strip */}
      <section className="section reveal" style={{ padding: '64px 0' }}>
        <div className="container">
          <div style={{ marginBottom: '24px' }}>
            <h2 className="section-title" style={{ marginBottom: '4px' }}>How Ordering & Pickup Works</h2>
            <p className="section-subtitle" style={{ fontSize: '0.92rem' }}>Simple, transparent neighbourhood service.</p>
          </div>

          <div className="grid-3" style={{ marginBottom: '36px' }}>
            <div className="step-card">
              <span className="step-num-pill">1</span>
              <div>
                <h3 style={{ fontSize: '1rem', marginBottom: '4px' }}>Search Stock</h3>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Browse medicines or add items to your Enquiry Bag.</p>
              </div>
            </div>
            <div className="step-card">
              <span className="step-num-pill">2</span>
              <div>
                <h3 style={{ fontSize: '1rem', marginBottom: '4px' }}>Call or Visit</h3>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Confirm availability on {pharmacy.phone} with your Rx.</p>
              </div>
            </div>
            <div className="step-card">
              <span className="step-num-pill">3</span>
              <div>
                <h3 style={{ fontSize: '1rem', marginBottom: '4px' }}>Pickup or Delivery</h3>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Collect at Malhore Road or request local delivery.</p>
              </div>
            </div>
          </div>

          <div className="grid-4">
            {[
              { name: 'Thermometers', sub: 'Digital & clinical' },
              { name: 'Pulse Oximeters', sub: 'SpO₂ & pulse check' },
              { name: 'Accu-Chek Supplies', sub: 'Meters & test strips' },
              { name: 'Walkers & Surgicals', sub: 'Mobility & home care' },
            ].map((gear) => (
              <div key={gear.name} className="card card-hover" style={{ padding: '16px 18px' }}>
                <strong style={{ fontSize: '0.95rem', display: 'block', marginBottom: '2px' }}>{gear.name}</strong>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{gear.sub}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Meet the Owner */}
      <MeetOwner />

      {/* Google Reviews Left-to-Right Marquee */}
      <ReviewsMarquee />

      {/* FAQ Section (Live Search + Smooth Accordion) */}
      <section className="section section-alt reveal">
        <div className="container" style={{ maxWidth: '840px' }}>
          <div style={{ textAlign: 'center', marginBottom: '28px' }}>
            <h2 className="section-title" style={{ marginBottom: '14px' }}>{t.home.faqTitle}</h2>
            <div style={{ position: 'relative', maxWidth: '460px', margin: '0 auto' }}>
              <Search
                size={16}
                style={{
                  position: 'absolute',
                  left: '14px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: 'var(--text-muted)',
                }}
              />
              <input
                type="text"
                className="form-input"
                value={faqQuery}
                onChange={(e) => setFaqQuery(e.target.value)}
                placeholder="Type to filter FAQs (e.g. location, stock, licence)..."
                style={{ paddingLeft: '40px', borderRadius: '999px' }}
                aria-label="Filter FAQs"
              />
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {filteredFaqs.map((faq, idx) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div key={faq.id} className={`faq-item ${isOpen ? 'open' : ''}`}>
                  <button
                    type="button"
                    className="faq-trigger"
                    onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                    aria-expanded={isOpen}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                      <span className="faq-num">0{idx + 1}</span>
                      <span>{lang === 'hi' ? faq.questionHi : faq.question}</span>
                    </div>
                    <span className="faq-chevron-wrap">
                      <ChevronDown size={17} />
                    </span>
                  </button>
                  <div className="faq-panel">
                    <div className="faq-panel-inner">
                      <div className="faq-answer">
                        {lang === 'hi' ? faq.answerHi : faq.answer}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
            {filteredFaqs.length === 0 && (
              <div className="card" style={{ textAlign: 'center', color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
                No matching FAQ found. Try &ldquo;location&rdquo;, &ldquo;stock&rdquo;, or &ldquo;licence&rdquo;.
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
