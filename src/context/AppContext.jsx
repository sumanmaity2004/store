import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { DEMO_MEDICINES } from '../data/demoMedicines';
import { DEMO_PHARMACY, DEMO_COMPLIANCE_ITEMS, DEMO_WEEKLY_HISTORY } from '../data/demoPharmacy';
import { TRANSLATIONS } from '../data/translations';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('sumit-theme');
    return saved === 'dark' || saved === 'light' ? saved : 'light';
  });

  const [lang, setLang] = useState(() => {
    const saved = localStorage.getItem('sumit-lang');
    return saved === 'hi' ? 'hi' : 'en';
  });

  const [medicines, setMedicines] = useState(DEMO_MEDICINES);
  const [pharmacy, setPharmacy] = useState(DEMO_PHARMACY);
  const [compliance, setCompliance] = useState(DEMO_COMPLIANCE_ITEMS);
  const [weeklyHistory, setWeeklyHistory] = useState(DEMO_WEEKLY_HISTORY);
  const [toasts, setToasts] = useState([]);
  const [enquiryBag, setEnquiryBag] = useState([]);
  const [bagOpen, setBagOpen] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('sumit-theme', theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('sumit-lang', lang);
  }, [lang]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  }, []);

  const toggleLang = useCallback(() => {
    setLang((prev) => (prev === 'en' ? 'hi' : 'en'));
  }, []);

  const addToast = useCallback((message, type = 'info') => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3600);
  }, []);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const addToBag = useCallback(
    (medicine) => {
      setEnquiryBag((prev) => {
        const existing = prev.find((item) => item.id === medicine.id);
        if (existing) {
          return prev.map((item) =>
            item.id === medicine.id ? { ...item, qty: item.qty + 1 } : item
          );
        }
        return [...prev, { ...medicine, qty: 1 }];
      });
      addToast(`Added "${medicine.name}" to your Store Enquiry Bag (Demo UI).`, 'info');
    },
    [addToast]
  );

  const updateBagQty = useCallback((id, delta) => {
    setEnquiryBag((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
  }, []);

  const removeFromBag = useCallback((id) => {
    setEnquiryBag((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const clearBag = useCallback(() => {
    setEnquiryBag([]);
  }, []);

  const t = TRANSLATIONS[lang];

  return (
    <AppContext.Provider
      value={{
        theme,
        toggleTheme,
        lang,
        toggleLang,
        t,
        medicines,
        setMedicines,
        pharmacy,
        setPharmacy,
        compliance,
        setCompliance,
        weeklyHistory,
        setWeeklyHistory,
        toasts,
        addToast,
        removeToast,
        enquiryBag,
        bagOpen,
        setBagOpen,
        addToBag,
        updateBagQty,
        removeFromBag,
        clearBag,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used inside AppProvider');
  }
  return ctx;
}
