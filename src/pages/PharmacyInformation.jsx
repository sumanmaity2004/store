import React from 'react';
import { Link } from 'react-router-dom';
import {
  Building2,
  FileText,
  UserCheck,
  MapPin,
  PackageCheck,
  Camera,
  AlertCircle,
  ArrowRight,
  ShieldAlert,
  QrCode,
  Scale,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function PharmacyInformation() {
  const { t, pharmacy, medicines } = useApp();

  return (
    <div className="section">
      <div className="container">
        <div className="section-header" style={{ marginBottom: '24px' }}>
          <span className="section-eyebrow">UP FSDA & Drugs Act Compliance</span>
          <h1 className="section-title">{t.info.title}</h1>
          <p className="section-subtitle">{t.info.subtitle}</p>
        </div>

        <div className="demo-banner" style={{ marginBottom: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <AlertCircle size={18} />
            <span>
              Official credentials are never fabricated. Unverified fields show &ldquo;Information pending verification&rdquo;.
            </span>
          </div>
        </div>

        {/* Row 1: Licensed Premises + Drug Licence Form 20 & 21 */}
        <div className="grid-2" style={{ marginBottom: '20px' }}>
          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--brand-primary)' }}>
              <Building2 size={20} />
              <h2 style={{ fontSize: '1.18rem' }}>Licensed Premises</h2>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.9rem' }}>
              <div>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.78rem', display: 'block' }}>Firm Name</span>
                <strong>{pharmacy.name}</strong> ({pharmacy.type})
              </div>
              <div>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.78rem', display: 'block' }}>Registered Address</span>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '6px', marginTop: '2px' }}>
                  <MapPin size={15} style={{ color: 'var(--brand-teal)', flexShrink: 0, marginTop: '3px' }} />
                  <strong>{pharmacy.fullAddress}</strong>
                </div>
              </div>
              <div>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.78rem', display: 'block' }}>State Licensing Authority</span>
                <strong>UP Food Safety & Drug Administration (UP FSDA)</strong>
              </div>
            </div>
          </div>

          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--brand-teal)' }}>
              <FileText size={20} />
              <h2 style={{ fontSize: '1.18rem' }}>Drug Licence (Form 20 & Form 21)</h2>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.9rem' }}>
              <div>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.78rem', display: 'block' }}>Form 20 (General Retail) & Form 21 (Schedule C/C1)</span>
                <span className="badge badge-warning" style={{ marginTop: '3px' }}>{pharmacy.licenceNumber}</span>
              </div>
              <div>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.78rem', display: 'block' }}>Licence Holder</span>
                <span className="badge badge-warning" style={{ marginTop: '3px' }}>{pharmacy.licenceHolder}</span>
              </div>
              <div>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.78rem', display: 'block' }}>Validity Period</span>
                <span className="badge badge-warning" style={{ marginTop: '3px' }}>{pharmacy.licenceValidity}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Row 2: Registered Pharmacist + Weekly Stock & Counter QR */}
        <div className="grid-2" style={{ marginBottom: '20px' }}>
          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--brand-primary)' }}>
              <UserCheck size={20} />
              <h2 style={{ fontSize: '1.18rem' }}>Registered Pharmacist (Rule 65)</h2>
            </div>

            <div style={{ display: 'flex', gap: '16px', alignItems: 'center', flexWrap: 'wrap' }}>
              <div
                style={{
                  width: '88px',
                  height: '88px',
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: 'var(--bg-surface-alt)',
                  border: '1px dashed var(--border-strong)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--text-muted)',
                  fontSize: '0.7rem',
                  textAlign: 'center',
                  padding: '6px',
                  flexShrink: 0,
                }}
              >
                <Camera size={20} style={{ marginBottom: '4px' }} />
                <span>Photo Pending</span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.88rem' }}>
                <div>
                  <span style={{ color: 'var(--text-muted)', fontSize: '0.76rem', display: 'block' }}>Pharmacist Name</span>
                  <span className="badge badge-warning">{pharmacy.pharmacistName}</span>
                </div>
                <div>
                  <span style={{ color: 'var(--text-muted)', fontSize: '0.76rem', display: 'block' }}>UP State Pharmacy Council Reg. No.</span>
                  <span className="badge badge-warning">{pharmacy.pharmacistRegNo}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--brand-teal)' }}>
              <PackageCheck size={20} />
              <h2 style={{ fontSize: '1.18rem' }}>Weekly Stock & Counter QR</h2>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.88rem' }}>
              <div>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.76rem', display: 'block' }}>Weekly Inventory Mandate (UP FSDA)</span>
                <span className="badge badge-neutral">{pharmacy.lastStockUpdate} · {medicines.length} sample items</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-secondary)' }}>
                <QrCode size={15} style={{ color: 'var(--brand-primary)', flexShrink: 0 }} />
                <span>Counter QR Poster: Demo placeholder ready in Admin</span>
              </div>
            </div>

            <div style={{ marginTop: 'auto', display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <Link to="/medicine-stock" className="btn btn-primary btn-sm">
                <span>Medicine Stock</span>
                <ArrowRight size={14} />
              </Link>
              <Link to="/admin/qr-code" className="btn btn-outline btn-sm">
                <span>QR Preview</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Row 3: Statutory Schedule H/H1 & IT Act Notices */}
        <div className="grid-2">
          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--status-danger)' }}>
              <ShieldAlert size={18} />
              <h2 style={{ fontSize: '1.08rem' }}>Schedule H, H1 & X Prescription Rule</h2>
            </div>
            <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
              Schedule H & H1 medicines (marked Rx) are dispensed strictly against a valid prescription from a Registered Medical Practitioner (RMP). Schedule H1 supplies are logged for 3 years per Drugs & Cosmetics Rules, 1945.
            </p>
          </div>

          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--brand-primary)' }}>
              <Scale size={18} />
              <h2 style={{ fontSize: '1.08rem' }}>Grievance & Digital Compliance</h2>
            </div>
            <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
              This portal follows UP FSDA retail transparency guidelines and IT Act, 2000 disclosure norms. Contact & grievance officer details will be active after owner verification.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
