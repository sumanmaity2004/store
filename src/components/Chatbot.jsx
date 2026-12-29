import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, Minus, X, Send, ShieldAlert, Bot } from 'lucide-react';
import { useApp } from '../context/AppContext';
import './Chatbot.css';

const WELCOME_MESSAGE =
  'Namaste! Welcome to Sumit Medical Store. I can help you find pharmacy information, published medicine stock and contact details. How can I assist you today?';

const QUICK_QUESTIONS = [
  'Where is the pharmacy?',
  'Show medicine stock.',
  'Who is the registered pharmacist?',
  'What are the opening hours?',
  'How can I contact the pharmacy?',
];

const MEDICAL_REFUSAL_KEYWORDS = [
  'dose',
  'dosage',
  'prescribe',
  'prescription',
  'diagnose',
  'diagnosis',
  'symptom',
  'fever',
  'pain',
  'headache',
  'cough',
  'substitute',
  'alternative',
  'replace',
  'take',
  'mg',
  'side effect',
  'antibiotic',
];

export default function Chatbot() {
  const { pharmacy, medicines } = useApp();
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      sender: 'bot',
      text: WELCOME_MESSAGE,
      isRefusal: false,
    },
  ]);

  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping, isOpen]);

  const buildReply = (query) => {
    const q = query.toLowerCase();

    if (MEDICAL_REFUSAL_KEYWORDS.some((kw) => q.includes(kw))) {
      return {
        text: 'I cannot provide medical diagnosis, prescriptions, dosage recommendations, or medicine substitutions.\n\nPlease consult a qualified doctor or speak directly with a registered pharmacist at Sumit Medical Store.',
        isRefusal: true,
      };
    }

    if (q.includes('where') || q.includes('address') || q.includes('location')) {
      return {
        text: `Sumit Medical Store is located at:\n${pharmacy.fullAddress}\n\nVisit the Contact page for location details.`,
        isRefusal: false,
      };
    }

    if (q.includes('stock') || q.includes('medicine') || q.includes('inventory')) {
      const sampleNames = medicines.slice(0, 4).map((m) => `• ${m.name} (${m.availability})`).join('\n');
      return {
        text: `We currently display ${medicines.length} sample items in our Medicine Stock directory (DEMO DATA — NOT LIVE INVENTORY):\n\n${sampleNames}\n\nOpen the Medicine Stock page to search or filter.`,
        isRefusal: false,
      };
    }

    if (q.includes('pharmacist') || q.includes('licence') || q.includes('license')) {
      return {
        text: `Registered Pharmacist: ${pharmacy.pharmacistName}\nRegistration No: ${pharmacy.pharmacistRegNo}\nDrug Licence: ${pharmacy.licenceNumber}\n\nAll official credentials remain marked as pending verification until confirmed by the store owner.`,
        isRefusal: false,
      };
    }

    if (q.includes('hour') || q.includes('open') || q.includes('timing')) {
      return {
        text: `Opening Hours: ${pharmacy.openingHours}.\n\nWe do not display invented store timings before owner verification.`,
        isRefusal: false,
      };
    }

    if (q.includes('contact') || q.includes('phone') || q.includes('call')) {
      return {
        text: `Contact Phone: ${pharmacy.phone}\nAddress: ${pharmacy.fullAddress}\n\nYou can also submit a UI prototype enquiry on the Contact page.`,
        isRefusal: false,
      };
    }

    return {
      text: 'This is a frontend UI prototype assistant with scripted demo responses. Try asking about the pharmacy address, sample medicine stock, registered pharmacist status, opening hours, or contact details.',
      isRefusal: false,
    };
  };

  const handleSend = (textToSend) => {
    const trimmed = (textToSend ?? input).trim();
    if (!trimmed || isTyping) return;

    const userMsg = { id: Date.now() + '-u', sender: 'user', text: trimmed };
    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const reply = buildReply(trimmed);
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + '-b',
          sender: 'bot',
          text: reply.text,
          isRefusal: reply.isRefusal,
        },
      ]);
      setIsTyping(false);
    }, 550);
  };

  if (!isOpen) {
    return (
      <button
        type="button"
        className="chatbot-launcher"
        onClick={() => {
          setIsOpen(true);
          setIsMinimized(false);
        }}
        aria-label="Open Sumit Pharmacy Assistant"
      >
        <MessageSquare size={20} />
        <span>Sumit Pharmacy Assistant</span>
      </button>
    );
  }

  return (
    <aside className={`chatbot-window ${isMinimized ? 'minimized' : ''}`} aria-label="Sumit Pharmacy Assistant">
      <div className="chatbot-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div
            style={{
              width: '32px',
              height: '32px',
              borderRadius: '8px',
              backgroundColor: 'rgba(255,255,255,0.16)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Bot size={18} />
          </div>
          <div>
            <div style={{ fontWeight: 700, fontSize: '0.94rem', lineHeight: 1.2 }}>
              Sumit Pharmacy Assistant
            </div>
            <div style={{ fontSize: '0.72rem', opacity: 0.82 }}>Store Info & Stock Help</div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
          <button
            type="button"
            onClick={() => setIsMinimized((prev) => !prev)}
            aria-label={isMinimized ? 'Expand chat' : 'Minimize chat'}
            style={{ color: '#FFFFFF', padding: '6px' }}
          >
            <Minus size={16} />
          </button>
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            aria-label="Close chat"
            style={{ color: '#FFFFFF', padding: '6px' }}
          >
            <X size={16} />
          </button>
        </div>
      </div>

      {!isMinimized && (
        <>
          <div className="chatbot-disclaimer">
            <ShieldAlert size={14} style={{ flexShrink: 0 }} />
            <span>No medical advice, diagnosis, dosage, or medicine substitutions.</span>
          </div>

          <div className="chatbot-messages">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`chat-bubble ${msg.sender} ${msg.isRefusal ? 'refusal' : ''}`}
              >
                {msg.text}
              </div>
            ))}
            {isTyping && (
              <div className="chat-bubble bot">
                <div className="typing-dots" aria-label="Assistant is typing">
                  <span />
                  <span />
                  <span />
                </div>
              </div>
            )}
            <div ref={endRef} />
          </div>

          <div className="chatbot-suggestions">
            {QUICK_QUESTIONS.map((q) => (
              <button
                key={q}
                type="button"
                className="chatbot-chip"
                onClick={() => handleSend(q)}
              >
                {q}
              </button>
            ))}
          </div>

          <form
            className="chatbot-input-row"
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
          >
            <input
              type="text"
              className="form-input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about address, stock, licence..."
              style={{ padding: '9px 12px', fontSize: '0.88rem' }}
            />
            <button
              type="submit"
              className="btn btn-teal btn-sm"
              disabled={!input.trim() || isTyping}
              aria-label="Send message"
            >
              <Send size={16} />
            </button>
          </form>
        </>
      )}
    </aside>
  );
}
