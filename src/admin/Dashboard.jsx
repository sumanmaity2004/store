import React from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  FileText,
  UserCheck,
  Pill,
  Clock,
  CalendarClock,
  ArrowRight,
  BarChart3,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { DEMO_ADMIN_OVERVIEW } from '../data/demoPharmacy';

export default function Dashboard() {
  const { medicines, compliance, weeklyHistory } = useApp();

  const inStockCount = medicines.filter((m) => m.availability === 'In Stock').length;
  const lowStockCount = medicines.filter((m) => m.availability === 'Low Stock').length;
  const outStockCount = medicines.filter((m) => m.availability === 'Out of Stock').length;

  const verifiedCompliance = compliance.filter((c) => c.status === 'Verified').length;

  const overviewCards = [
    {
      label: 'Profile Completion',
      value: `${DEMO_ADMIN_OVERVIEW.profileCompletion}%`,
      sub: 'Address & basic info set',
      icon: CheckCircle2,
      color: 'var(--brand-teal)',
    },
    {
      label: 'Licence Information',
      value: DEMO_ADMIN_OVERVIEW.licenceStatus,
      sub: 'Form 20 / Form 21',
      icon: FileText,
      color: 'var(--status-warning)',
    },
    {
      label: 'Pharmacist Information',
      value: DEMO_ADMIN_OVERVIEW.pharmacistStatus,
      sub: 'Registration & photo',
      icon: UserCheck,
      color: 'var(--status-warning)',
    },
    {
      label: 'Published Medicines',
      value: `${medicines.length} Items`,
      sub: 'Sample demo inventory',
      icon: Pill,
      color: 'var(--brand-primary)',
    },
    {
      label: 'Last Stock Update',
      value: DEMO_ADMIN_OVERVIEW.lastStockUpdate,
      sub: 'Prototype dataset',
      icon: Clock,
      color: 'var(--text-secondary)',
    },
    {
      label: 'Next Update Due',
      value: DEMO_ADMIN_OVERVIEW.nextUpdateDue,
      sub: 'Weekly cadence preview',
      icon: CalendarClock,
      color: 'var(--status-info)',
    },
  ];

  const stockBars = [
    { label: 'In Stock', count: inStockCount, color: 'var(--status-success)' },
    { label: 'Low Stock', count: lowStockCount, color: 'var(--status-warning)' },
    { label: 'Out of Stock', count: outStockCount, color: 'var(--status-danger)' },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <h1 style={{ fontSize: '1.65rem', marginBottom: '4px' }}>Pharmacy Admin Dashboard</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
            Overview of Sumit Medical Store profile, compliance, and sample medicine stock.
          </p>
        </div>
        <Link to="/admin/medicines" className="btn btn-primary btn-sm">
          <span>Manage Medicines</span>
          <ArrowRight size={15} />
        </Link>
      </div>

      {/* 6 Overview Cards */}
      <div className="grid-3">
        {overviewCards.map((card) => {
          const Icon = card.icon;
          return (
            <div key={card.label} className="card" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', fontWeight: 600 }}>
                  {card.label}
                </span>
                <Icon size={18} style={{ color: card.color }} />
              </div>
              <div style={{ fontSize: '1.35rem', fontWeight: 700, fontFamily: 'var(--font-display)' }}>
                {card.value}
              </div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{card.sub}</div>
            </div>
          );
        })}
      </div>

      {/* Chart + Recent Activity */}
      <div className="grid-2">
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <BarChart3 size={18} style={{ color: 'var(--brand-teal)' }} />
              <h2 style={{ fontSize: '1.1rem' }}>Sample Inventory Breakdown</h2>
            </div>
            <span className="badge badge-neutral">Demo Data</span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {stockBars.map((bar) => {
              const pct = medicines.length ? Math.round((bar.count / medicines.length) * 100) : 0;
              return (
                <div key={bar.label}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.86rem', marginBottom: '6px' }}>
                    <span style={{ fontWeight: 600 }}>{bar.label}</span>
                    <span style={{ color: 'var(--text-secondary)' }}>
                      {bar.count} items ({pct}%)
                    </span>
                  </div>
                  <div
                    style={{
                      height: '10px',
                      borderRadius: '999px',
                      backgroundColor: 'var(--bg-surface-alt)',
                      overflow: 'hidden',
                    }}
                  >
                    <div
                      style={{
                        width: `${pct}%`,
                        height: '100%',
                        backgroundColor: bar.color,
                        borderRadius: '999px',
                        transition: 'width 250ms ease',
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)', paddingTop: '8px', borderTop: '1px solid var(--border-subtle)' }}>
            Compliance Checklist: <strong>{verifiedCompliance}</strong> of <strong>{compliance.length}</strong> items verified.
          </div>
        </div>

        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <h2 style={{ fontSize: '1.1rem' }}>Recent Simulated Stock Uploads</h2>
            <Link to="/admin/history" style={{ fontSize: '0.84rem', color: 'var(--brand-teal)', fontWeight: 600 }}>
              View All
            </Link>
          </div>

          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.86rem', textAlign: 'left' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--border-subtle)', color: 'var(--text-muted)' }}>
                  <th style={{ padding: '8px 6px' }}>File</th>
                  <th style={{ padding: '8px 6px' }}>Items</th>
                  <th style={{ padding: '8px 6px' }}>Status</th>
                </tr>
              </thead>
              <tbody>
                {weeklyHistory.slice(0, 4).map((item) => (
                  <tr key={item.id} style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                    <td style={{ padding: '10px 6px', fontWeight: 500 }}>{item.fileName}</td>
                    <td style={{ padding: '10px 6px' }}>{item.itemsCount}</td>
                    <td style={{ padding: '10px 6px' }}>
                      <span className="badge badge-neutral">{item.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
