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

      {/* 3 Store Essential Highlight Cards (Zero duplication with UP FSDA band) */}
      <section className="reveal" style={{ paddingBottom: '64px' }}>
        <div className="container grid-3">
          <div
            className="card card-hover"
            style={{
              backgroundColor: 'rgba(15, 118, 110, 0.09)',
              borderColor: 'rgba(15, 118, 110, 0.24)',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
            }}
          >
            <h3 style={{ fontSize: '1.18rem' }}>Medicines & Medical Gear</h3>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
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
              <ArrowRight size={14} />
            </Link>
          </div>

          <div
            className="card card-hover"
            style={{
              backgroundColor: 'rgba(232, 197, 110, 0.16)',
              borderColor: 'rgba(180, 83, 9, 0.24)',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
            }}
          >
            <h3 style={{ fontSize: '1.18rem' }}>Hours, Delivery & Payments</h3>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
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
              <ArrowRight size={14} />
            </a>
          </div>

          <div
            className="card card-hover"
            style={{
              backgroundColor: 'rgba(23, 59, 100, 0.08)',
              borderColor: 'rgba(23, 59, 100, 0.22)',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
            }}
          >
            <h3 style={{ fontSize: '1.18rem' }}>Visit Our Store</h3>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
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
              </a>
              <Link to="/contact" className="btn btn-outline btn-sm" style={{ borderRadius: '999px' }}>
                <span>Contact</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Dark Clinical UP FSDA Compliance Band */}
      <section
        className="section reveal"
        style={{
          backgroundColor: '#0F1B2E',
          color: '#F3F6FA',
          borderTop: '1px solid #203149',
          borderBottom: '1px solid #203149',
        }}
      >
        <div className="container">
          <div className="section-header" style={{ marginBottom: '28px' }}>
            <h2 className="section-title" style={{ color: '#F3F6FA' }}>{t.home.overviewTitle}</h2>
          </div>

          <div className="grid-4">
            <div className="card card-hover" style={{ backgroundColor: 'rgba(22, 36, 56, 0.82)', backdropFilter: 'blur(8px)', borderColor: 'rgba(74, 139, 224, 0.28)', boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.08)', color: '#F3F6FA', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <FileCheck2 size={20} style={{ color: '#4A8BE0' }} />
              <h3 style={{ fontSize: '0.98rem', color: '#F3F6FA' }}>Form 20 & 21 Licence</h3>
              <span className="badge badge-warning" style={{ width: 'fit-content' }}>{pharmacy.licenceNumber}</span>
            </div>

            <div className="card card-hover" style={{ backgroundColor: 'rgba(22, 36, 56, 0.82)', backdropFilter: 'blur(8px)', borderColor: 'rgba(50, 182, 173, 0.28)', boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.08)', color: '#F3F6FA', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <UserCheck size={20} style={{ color: '#32B6AD' }} />
              <h3 style={{ fontSize: '0.98rem', color: '#F3F6FA' }}>Registered Pharmacist</h3>
              <span className="badge badge-warning" style={{ width: 'fit-content' }}>{pharmacy.pharmacistName}</span>
            </div>

            <div className="card card-hover" style={{ backgroundColor: 'rgba(22, 36, 56, 0.82)', backdropFilter: 'blur(8px)', borderColor: 'rgba(96, 165, 250, 0.28)', boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.08)', color: '#F3F6FA', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <PackageSearch size={20} style={{ color: '#60A5FA' }} />
              <h3 style={{ fontSize: '0.98rem', color: '#F3F6FA' }}>Weekly Stock List</h3>
              <span className="badge" style={{ width: 'fit-content', backgroundColor: 'rgba(255,255,255,0.08)', color: '#B8C4D4' }}>
                {medicines.length} Demo Items
              </span>
            </div>

            <div className="card card-hover" style={{ backgroundColor: 'rgba(22, 36, 56, 0.82)', backdropFilter: 'blur(8px)', borderColor: 'rgba(248, 113, 113, 0.28)', boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.08)', color: '#F3F6FA', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <ShieldCheck size={20} style={{ color: '#F87171' }} />
              <h3 style={{ fontSize: '0.98rem', color: '#F3F6FA' }}>Schedule H / H1 Rx</h3>
              <span className="badge badge-danger" style={{ width: 'fit-content' }}>Valid Rx Required</span>
            </div>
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
