import React, { useState } from 'react';
import { NavLink, Outlet, Link } from 'react-router-dom';
import {
  LayoutDashboard,
  Building2,
  FileText,
  UserCheck,
  Pill,
  FileSpreadsheet,
  ReceiptIndianRupee,
  Bot,
  QrCode,
  History,
  CheckSquare,
  Settings as SettingsIcon,
  ArrowLeft,
  Menu,
  X,
  Cross,
} from 'lucide-react';
import ThemeToggle from '../components/ThemeToggle';
import './AdminLayout.css';

const ADMIN_LINKS = [
  { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/admin/profile', label: 'Pharmacy Profile', icon: Building2 },
  { to: '/admin/licence', label: 'Licence Details', icon: FileText },
  { to: '/admin/pharmacist', label: 'Pharmacist Details', icon: UserCheck },
  { to: '/admin/medicines', label: 'Medicine Inventory', icon: Pill },
  { to: '/admin/upload', label: 'Stock Upload', icon: FileSpreadsheet },
  { to: '/admin/price-list', label: 'Price List', icon: ReceiptIndianRupee },
  { to: '/admin/chatbot', label: 'Chatbot Settings', icon: Bot },
  { to: '/admin/qr-code', label: 'QR Code', icon: QrCode },
  { to: '/admin/history', label: 'Weekly Update History', icon: History },
  { to: '/admin/compliance', label: 'Compliance Checklist', icon: CheckSquare },
  { to: '/admin/settings', label: 'Settings', icon: SettingsIcon },
];

export default function AdminLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const renderLinks = (onClickItem) => (
    <nav className="admin-nav-list" aria-label="Admin navigation">
      {ADMIN_LINKS.map((item) => {
        const Icon = item.icon;
        return (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            onClick={onClickItem}
            className={({ isActive }) => `admin-nav-link ${isActive ? 'active' : ''}`}
          >
            <Icon size={17} />
            <span>{item.label}</span>
          </NavLink>
        );
      })}
    </nav>
  );

  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '0 6px' }}>
          <div
            style={{
              width: '34px',
              height: '34px',
              borderRadius: '8px',
              backgroundColor: 'var(--brand-teal)',
              color: '#FFFFFF',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Cross size={18} strokeWidth={2.5} />
          </div>
          <div>
            <div style={{ fontWeight: 700, fontSize: '0.96rem', fontFamily: 'var(--font-display)' }}>
              Sumit Medical
            </div>
            <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Admin UI Prototype</div>
          </div>
        </div>

        {renderLinks()}

        <div style={{ marginTop: 'auto', paddingTop: '16px', borderTop: '1px solid var(--border-subtle)' }}>
          <Link to="/" className="btn btn-outline btn-sm" style={{ width: '100%' }}>
            <ArrowLeft size={15} />
            <span>Back to Public Site</span>
          </Link>
        </div>
      </aside>

      {mobileOpen && (
        <div className="admin-drawer-backdrop" onClick={() => setMobileOpen(false)}>
          <div className="admin-drawer-panel" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 6px' }}>
              <strong style={{ fontFamily: 'var(--font-display)' }}>Admin Menu</strong>
              <button type="button" onClick={() => setMobileOpen(false)} aria-label="Close admin menu">
                <X size={20} />
              </button>
            </div>
            {renderLinks(() => setMobileOpen(false))}
            <div style={{ marginTop: '20px' }}>
              <Link to="/" className="btn btn-outline btn-sm" style={{ width: '100%' }} onClick={() => setMobileOpen(false)}>
                <ArrowLeft size={15} />
                <span>Back to Public Site</span>
              </Link>
            </div>
          </div>
        </div>
      )}

      <div className="admin-main">
        <header className="admin-topbar">
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <button
              type="button"
              className="admin-mobile-menu-btn"
              onClick={() => setMobileOpen(true)}
              aria-label="Open admin menu"
            >
              <Menu size={20} />
            </button>
            <div>
              <span className="badge badge-info">UI Prototype — Local State Only (No Auth / No Backend)</span>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <ThemeToggle />
          </div>
        </header>

        <main className="admin-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
