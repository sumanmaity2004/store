import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, LayoutGrid, Table as TableIcon, RotateCcw, AlertTriangle, PackageX } from 'lucide-react';
import { useApp } from '../context/AppContext';
import MedicineCard from '../components/MedicineCard';
import MedicineTable from '../components/MedicineTable';

export default function MedicineStock() {
  const { t, medicines } = useApp();
  const [searchParams] = useSearchParams();

  const [search, setSearch] = useState(searchParams.get('q') || '');
  const [categoryFilter, setCategoryFilter] = useState(searchParams.get('cat') || 'All');
  const [brandFilter, setBrandFilter] = useState('All');
  const [genericFilter, setGenericFilter] = useState('All');
  const [manufacturerFilter, setManufacturerFilter] = useState('All');
  const [availabilityFilter, setAvailabilityFilter] = useState('All');
  const [sortBy, setSortBy] = useState('relevance');
  const [viewMode, setViewMode] = useState('cards');

  useEffect(() => {
    const qParam = searchParams.get('q');
    const catParam = searchParams.get('cat');
    if (qParam !== null) setSearch(qParam);
    if (catParam !== null) setCategoryFilter(catParam);
  }, [searchParams]);

  const categories = useMemo(() => ['All', ...new Set(medicines.map((m) => m.category || 'General'))], [medicines]);
  const brands = useMemo(() => ['All', ...new Set(medicines.map((m) => m.brand))], [medicines]);
  const generics = useMemo(() => ['All', ...new Set(medicines.map((m) => m.genericName))], [medicines]);
  const manufacturers = useMemo(() => ['All', ...new Set(medicines.map((m) => m.manufacturer))], [medicines]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = medicines.filter((m) => {
      const matchesSearch =
        !q ||
        m.name.toLowerCase().includes(q) ||
        m.brand.toLowerCase().includes(q) ||
        m.genericName.toLowerCase().includes(q) ||
        m.manufacturer.toLowerCase().includes(q);
      const matchesCat = categoryFilter === 'All' || m.category === categoryFilter;
      const matchesBrand = brandFilter === 'All' || m.brand === brandFilter;
      const matchesGeneric = genericFilter === 'All' || m.genericName === genericFilter;
      const matchesMfg = manufacturerFilter === 'All' || m.manufacturer === manufacturerFilter;
      const matchesAvail = availabilityFilter === 'All' || m.availability === availabilityFilter;
      return matchesSearch && matchesCat && matchesBrand && matchesGeneric && matchesMfg && matchesAvail;
    });

    if (sortBy === 'price-asc') return [...list].sort((a, b) => a.mrp - b.mrp);
    if (sortBy === 'price-desc') return [...list].sort((a, b) => b.mrp - a.mrp);
    if (sortBy === 'name-asc') return [...list].sort((a, b) => a.name.localeCompare(b.name));
    return list;
  }, [medicines, search, categoryFilter, brandFilter, genericFilter, manufacturerFilter, availabilityFilter, sortBy]);

  const hasActiveFilters =
    search.trim() !== '' ||
    categoryFilter !== 'All' ||
    brandFilter !== 'All' ||
    genericFilter !== 'All' ||
    manufacturerFilter !== 'All' ||
    availabilityFilter !== 'All';

  const resetFilters = () => {
    setSearch('');
    setCategoryFilter('All');
    setBrandFilter('All');
    setGenericFilter('All');
    setManufacturerFilter('All');
    setAvailabilityFilter('All');
    setSortBy('relevance');
  };

  return (
    <div className="section" style={{ paddingTop: '36px' }}>
      <div className="container">
        {/* Demo Notice Banner */}
        <div className="demo-banner" style={{ marginBottom: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <AlertTriangle size={18} />
            <span>{t.common.demoBadge} · Schedule H/H1 (Rx) medicines require valid doctor prescription at store.</span>
          </div>
          <span style={{ fontSize: '0.82rem', fontWeight: 500 }}>{t.stock.lastUpdated}</span>
        </div>

        {/* Header + Sort + View Mode */}
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '16px',
            marginBottom: '18px',
          }}
        >
          <div>
            <h1 className="section-title" style={{ marginBottom: '4px' }}>{t.stock.title}</h1>
            <p className="section-subtitle">{t.stock.subtitle}</p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
            <select
              className="form-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort medicines"
              style={{ width: 'auto', padding: '7px 12px', fontSize: '0.85rem' }}
            >
              <option value="relevance">Sort: Relevance</option>
              <option value="price-asc">MRP: Low to High</option>
              <option value="price-desc">MRP: High to Low</option>
              <option value="name-asc">Name: A to Z</option>
            </select>

            <div style={{ display: 'flex', gap: '6px' }}>
              <button
                type="button"
                onClick={() => setViewMode('cards')}
                className={`btn btn-sm ${viewMode === 'cards' ? 'btn-primary' : 'btn-outline'}`}
              >
                <LayoutGrid size={15} />
                <span>Grid</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('table')}
                className={`btn btn-sm ${viewMode === 'table' ? 'btn-primary' : 'btn-outline'}`}
              >
                <TableIcon size={15} />
                <span>Table</span>
              </button>
            </div>
          </div>
        </div>

        {/* Category Chips */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '18px' }}>
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategoryFilter(cat)}
              className={`btn btn-sm ${categoryFilter === cat ? 'btn-teal' : 'btn-outline'}`}
              style={{ borderRadius: '999px', padding: '6px 14px', fontSize: '0.82rem' }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search & Filters */}
        <div className="card" style={{ marginBottom: '24px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div style={{ position: 'relative' }}>
            <Search
              size={18}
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
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t.stock.searchPlaceholder}
              style={{ paddingLeft: '42px' }}
              aria-label="Search medicines"
            />
          </div>

          <div className="grid-4" style={{ gap: '12px' }}>
            <div className="form-group">
              <label className="form-label" htmlFor="filter-brand">Brand</label>
              <select
                id="filter-brand"
                className="form-select"
                value={brandFilter}
                onChange={(e) => setBrandFilter(e.target.value)}
              >
                {brands.map((b) => (
                  <option key={b} value={b}>{b}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="filter-generic">Generic Name</label>
              <select
                id="filter-generic"
                className="form-select"
                value={genericFilter}
                onChange={(e) => setGenericFilter(e.target.value)}
              >
                {generics.map((g) => (
                  <option key={g} value={g}>{g}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="filter-mfg">Manufacturer</label>
              <select
                id="filter-mfg"
                className="form-select"
                value={manufacturerFilter}
                onChange={(e) => setManufacturerFilter(e.target.value)}
              >
                {manufacturers.map((m) => (
                  <option key={m} value={m}>{m}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="filter-avail">Availability</label>
              <select
                id="filter-avail"
                className="form-select"
                value={availabilityFilter}
                onChange={(e) => setAvailabilityFilter(e.target.value)}
              >
                <option value="All">All</option>
                <option value="In Stock">In Stock</option>
                <option value="Low Stock">Low Stock</option>
                <option value="Out of Stock">Out of Stock</option>
              </select>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
            <span>
              Showing <strong>{filtered.length}</strong> of <strong>{medicines.length}</strong> sample items
            </span>
            {hasActiveFilters && (
              <button type="button" onClick={resetFilters} className="btn btn-ghost btn-sm" style={{ color: 'var(--brand-teal)' }}>
                <RotateCcw size={14} />
                <span>{t.stock.clearFilters}</span>
              </button>
            )}
          </div>
        </div>

        {/* Results or Empty State */}
        {filtered.length === 0 ? (
          <div
            className="card"
            style={{
              textAlign: 'center',
              padding: '56px 24px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '12px',
            }}
          >
            <div
              style={{
                width: '56px',
                height: '56px',
                borderRadius: '50%',
                backgroundColor: 'var(--bg-surface-alt)',
                color: 'var(--text-muted)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <PackageX size={28} />
            </div>
            <h3 style={{ fontSize: '1.2rem' }}>{t.stock.emptyTitle}</h3>
            <p style={{ color: 'var(--text-secondary)', maxWidth: '420px', fontSize: '0.92rem' }}>
              {t.stock.emptyDesc}
            </p>
            <button type="button" onClick={resetFilters} className="btn btn-primary btn-sm" style={{ marginTop: '6px' }}>
              <RotateCcw size={14} />
              <span>{t.stock.clearFilters}</span>
            </button>
          </div>
        ) : viewMode === 'table' ? (
          <MedicineTable medicines={filtered} />
        ) : (
          <div className="grid-3">
            {filtered.map((med) => (
              <MedicineCard key={med.id} medicine={med} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
