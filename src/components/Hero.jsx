import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, FileCheck2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import './Hero.css';

export default function Hero() {
  const { t, lang } = useApp();

  return (
    <section className="hero-wrapper">
      <div className="hero-overlay" aria-hidden="true" />

      <div className="container hero-inner">
        <div className="hero-content">
          <h1 className="hero-headline">
            {lang === 'hi' ? 'चिनहट की आपकी अपनी भरोसेमंद फार्मेसी।' : 'Your Neighbourhood Pharmacy in Chinhat.'}
          </h1>
          <p className="hero-subtitle" style={{ marginBottom: '22px' }}>
            {lang === 'hi'
              ? 'सही दवाइयाँ, स्पष्ट जानकारी · सुबह 8:30 – रात 11:00'
              : 'Genuine medicines & honest care · Open 8:30 AM – 11:00 PM'}
          </p>

          <div className="hero-actions" style={{ marginBottom: 0 }}>
            <Link to="/medicine-stock" className="btn hero-cta-gold">
              <span>{t.hero.btnStock}</span>
              <ArrowRight size={17} />
            </Link>
            <Link to="/pharmacy-information" className="btn hero-cta-outline">
              <FileCheck2 size={17} />
              <span>{t.hero.btnInfo}</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
