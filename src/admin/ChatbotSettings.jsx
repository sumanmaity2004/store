import React, { useState } from 'react';
import { Bot, ShieldAlert, Save } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function ChatbotSettings() {
  const { addToast } = useApp();
  const [assistantName, setAssistantName] = useState('Sumit Pharmacy Assistant');
  const [greeting, setGreeting] = useState(
    'Namaste! Welcome to Sumit Medical Store. I can help you find pharmacy information, published medicine stock and contact details. How can I assist you today?'
  );
  const [strictMedicalRefusal, setStrictMedicalRefusal] = useState(true);

  const handleSave = (e) => {
    e.preventDefault();
    addToast('Chatbot UI settings saved in local prototype state.', 'info');
  };

  return (
    <div style={{ maxWidth: '760px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div>
        <h1 style={{ fontSize: '1.55rem', marginBottom: '4px' }}>Chatbot Settings (UI Prototype)</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
          Configure scripted assistant greeting and safety guardrails for the floating widget.
        </p>
      </div>

      <form className="card" onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div className="form-group">
          <label className="form-label" htmlFor="bot-name">Assistant Display Name</label>
          <input
            id="bot-name"
            className="form-input"
            value={assistantName}
            onChange={(e) => setAssistantName(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="bot-greeting">Welcome Message</label>
          <textarea
            id="bot-greeting"
            rows="3"
            className="form-textarea"
            value={greeting}
            onChange={(e) => setGreeting(e.target.value)}
          />
        </div>

        <div
          style={{
            padding: '14px',
            borderRadius: 'var(--radius-sm)',
            backgroundColor: 'var(--bg-surface-alt)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <ShieldAlert size={18} style={{ color: 'var(--status-danger)' }} />
            <div>
              <strong style={{ fontSize: '0.9rem' }}>Strict Medical Advice Refusal</strong>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                Refuses diagnosis, prescriptions, dosage, and medicine substitutions.
              </div>
            </div>
          </div>
          <input
            type="checkbox"
            checked={strictMedicalRefusal}
            onChange={(e) => setStrictMedicalRefusal(e.target.checked)}
            aria-label="Toggle strict medical advice refusal"
            style={{ width: '18px', height: '18px' }}
          />
        </div>

        <div>
          <button type="submit" className="btn btn-primary">
            <Save size={16} />
            <span>Save Prototype Settings</span>
          </button>
        </div>
      </form>
    </div>
  );
}
