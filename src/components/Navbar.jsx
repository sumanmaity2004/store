import React, { useMemo, useState } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { Cross, Globe, Menu, X, Search, ShoppingBag, MapPin, Sun, Moon, Phone } from 'lucide-react';
import { useApp } from '../context/AppContext';
import './Navbar.css';

export default function Navbar() {
  const { lang, toggleLang, theme, toggleTheme, t, medicines, pharmacy, enquiryBag, setBagOpen } = useApp();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);
  const navigate = useNavigate();

  const totalBagItems = enquiryBag.reduce((sum, item) => sum + item.qty, 0);

  const navItems = [
    { to: '/', label: t.nav.home },
    { to: '/medicine-stock', label: t.nav.stock },
    { to: '/pharmacy-information', label: t.nav.info },
    { to: '/about', label: t.nav.about },
    { to: '/contact', label: t.nav.contact },
  ];

  const suggestions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return medicines
      .filter(
        (m) =>
          m.name.toLowerCase().includes(q) ||
          m.genericName.toLowerCase().includes(q) ||
          m.brand.toLowerCase().includes(q)
      )
      .slice(0, 5);
  }, [medicines, searchQuery]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setShowDropdown(false);
    navigate(`/medicine-stock?q=${encodeURIComponent(searchQuery.trim())}`);
  };

  const handleSelectSuggestion = (name) => {
    setSearchQuery(name);
    setShowDropdown(false);
    navigate(`/medicine-stock?q=${encodeURIComponent(name)}`);
  };

  const renderSearchBar = (isMobile = false) => (
    <div className={`navbar-search-wrap ${isMobile ? '' : 'navbar-search-desktop'}`}>
      <form className="navbar-search-form" onSubmit={handleSearchSubmit}>
        <input
          type="text"
          className="navbar-search-input"
          value={searchQuery}
          onFocus={() => setShowDropdown(true)}
          onBlur={() => setTimeout(() => setShowDropdown(false), 160)}
          onChange={(e) => {
            setSearchQuery(e.target.value);
            setShowDropdown(true);
          }}
          placeholder="Search for medicines, brands, salts..."
          aria-label="Search medicines"
        />
        <button type="submit" className="navbar-search-btn" aria-label="Search">
          <Search size={16} />
        </button>
      </form>

      {showDropdown && suggestions.length > 0 && (
        <div className="navbar-search-dropdown">
          {suggestions.map((med) => (
            <button
              key={med.id}
              type="button"
              className="navbar-search-item"
              onMouseDown={() => handleSelectSuggestion(med.name)}
            >
              <div>
                <div style={{ fontWeight: 600 }}>{med.name}</div>
                <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                  {med.genericName} · {med.brand}
                </div>
              </div>
              <span style={{ fontWeight: 700, color: 'var(--brand-primary)', fontSize: '0.84rem' }}>
                ₹{Number(med.mrp).toFixed(2)}
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );

  return (
    <>
      <div className="navbar-wrapper">
        <header className="navbar">
          <div className="container navbar-inner">
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <Link to="/" className="navbar-brand">
                <div className="navbar-logo-mark" aria-hidden="true">
                  <Cross size={18} strokeWidth={2.5} />
                </div>
                <div className="navbar-brand-text">
                  <span className="navbar-brand-name">{t.brandName}</span>
                  <span className="navbar-brand-sub">{t.common.retailPharmacy}</span>
                </div>
              </Link>

              <a
                href={pharmacy.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="navbar-location-pill"
                title="Locate Sumit Medical Store on Google Maps"
              >
                <MapPin size={13} style={{ color: '#E8C56E' }} />
                <span>Chinhat, Lucknow · Locate</span>
              </a>
            </div>

            {renderSearchBar(false)}

            <div className="navbar-actions">
              <a
                href={`tel:${pharmacy.phone.replace(/\s+/g, '')}`}
                className="nav-icon-btn hide-mobile"
                title={`Call ${pharmacy.phone}`}
              >
                <Phone size={15} />
                <span>{pharmacy.phone}</span>
              </a>

              <button
                type="button"
                onClick={() => setBagOpen(true)}
                className="nav-icon-btn bag-btn"
                aria-label="Open Store Enquiry Bag"
              >
                <ShoppingBag size={16} />
                <span className="hide-mobile">Bag</span>
                {totalBagItems > 0 && <span className="bag-count">{totalBagItems}</span>}
              </button>

              <div className="navbar-actions navbar-actions-desktop">
                <button
                  type="button"
                  onClick={toggleLang}
                  className="nav-icon-btn"
                  aria-label="Toggle Hindi or English"
                >
                  <Globe size={15} />
                  <span>{lang === 'en' ? 'हिंदी' : 'EN'}</span>
                </button>

                <button
                  type="button"
                  onClick={toggleTheme}
                  className="nav-icon-btn"
                  aria-label="Toggle Dark or Light theme"
                >
                  {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
                </button>
              </div>

              <button
                type="button"
                className="navbar-mobile-toggle"
                onClick={() => setDrawerOpen(true)}
                aria-label="Open navigation menu"
              >
                <Menu size={21} />
              </button>
            </div>
          </div>
        </header>

        <div className="mobile-search-strip">{renderSearchBar(true)}</div>
      </div>

      {/* Transparent Centered Sub-navigation Bar */}
      <div className="subnav-bar">
        <div className="container subnav-inner">
          <nav className="navbar-links" aria-label="Main navigation">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) => `navbar-link ${isActive ? 'active' : ''}`}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </div>

      {drawerOpen && (
        <div className="mobile-drawer-backdrop" onClick={() => setDrawerOpen(false)}>
          <div className="mobile-drawer" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ fontWeight: 700, fontFamily: 'var(--font-display)' }}>{t.brandName}</span>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close navigation menu"
                style={{ padding: '6px', color: 'var(--text-secondary)' }}
              >
                <X size={20} />
              </button>
            </div>

            <nav className="mobile-drawer-links" aria-label="Mobile navigation">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  onClick={() => setDrawerOpen(false)}
                  className={({ isActive }) => `mobile-drawer-link ${isActive ? 'active' : ''}`}
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>

            <div
              style={{
                marginTop: 'auto',
                paddingTop: '16px',
                borderTop: '1px solid var(--border-subtle)',
                display: 'flex',
                gap: '8px',
              }}
            >
              <button type="button" onClick={toggleLang} className="btn btn-outline btn-sm" style={{ flex: 1 }}>
                <Globe size={15} />
                <span>{lang === 'en' ? 'हिंदी' : 'English'}</span>
              </button>
              <button type="button" onClick={toggleTheme} className="btn btn-outline btn-sm" style={{ flex: 1 }}>
                {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
                <span>{theme === 'dark' ? 'Light' : 'Dark'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
