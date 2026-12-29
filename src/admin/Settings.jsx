import React from 'react';
import { Globe, RotateCcw } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { DEMO_MEDICINES } from '../data/demoMedicines';
import { DEMO_PHARMACY, DEMO_COMPLIANCE_ITEMS, DEMO_WEEKLY_HISTORY } from '../data/demoPharmacy';
import ThemeToggle from '../components/ThemeToggle';

export default function Settings() {
  const { lang, toggleLang, setMedicines, setPharmacy, setCompliance, setWeeklyHistory, addToast } = useApp();

  const handleReset = () => {
    setMedicines(DEMO_MEDICINES);
    setPharmacy(DEMO_PHARMACY);
    setCompliance(DEMO_COMPLIANCE_ITEMS);
    setWeeklyHistory(DEMO_WEEKLY_HISTORY);
    addToast('All prototype data reset to initial demo defaults.', 'info');
  };

  return (
    <div style={{ maxWidth: '720px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div>
        <h1 style={{ fontSize: '1.55rem', marginBottom: '4px' }}>Settings</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
          Appearance, language preferences, and local prototype state controls.
        </p>
      </div>

      <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px' }}>
          <div>
            <strong>Color Theme</strong>
            <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
              Switch between Light and Dark theme (persisted in localStorage).
            </div>
          </div>
          <ThemeToggle />
        </div>

        <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '18px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px' }}>
          <div>
            <strong>Public Interface Language</strong>
            <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
              Current: {lang === 'en' ? 'English' : 'हिंदी (Hindi)'}
            </div>
          </div>
          <button type="button" className="btn btn-outline btn-sm" onClick={toggleLang}>
            <Globe size={15} />
            <span>Switch to {lang === 'en' ? 'हिंदी' : 'English'}</span>
          </button>
        </div>

        <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '18px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', flexWrap: 'wrap' }}>
          <div>
            <strong>Reset Prototype State</strong>
            <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
              Restore sample medicines, pending verification fields, and checklist defaults.
            </div>
          </div>
          <button type="button" className="btn btn-outline btn-sm" onClick={handleReset}>
            <RotateCcw size={15} />
            <span>Reset Demo Data</span>
          </button>
        </div>
      </div>
    </div>
  );
}
