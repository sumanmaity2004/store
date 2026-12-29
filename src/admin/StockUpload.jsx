import React, { useState } from 'react';
import { UploadCloud, FileSpreadsheet, Play } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function StockUpload() {
  const { setWeeklyHistory, addToast } = useApp();
  const [dragActive, setDragActive] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);

  const handleFile = (file) => {
    if (!file) return;
    setSelectedFile({
      name: file.name,
      sizeKB: Math.max(1, Math.round(file.size / 1024)),
      type: file.type || 'Spreadsheet',
    });
    addToast(`Selected "${file.name}" for local preview.`, 'info');
  };

  const simulatePreviewImport = () => {
    if (!selectedFile) return;
    setWeeklyHistory((prev) => [
      {
        id: `upd-${Date.now()}`,
        date: 'Simulated Local Preview',
        fileName: selectedFile.name,
        itemsCount: 14,
        status: 'Local Preview Only',
        uploadedBy: 'Admin UI Prototype',
      },
      ...prev,
    ]);
    addToast('Simulated stock file added to local Weekly Update History (no server upload).', 'info');
    setSelectedFile(null);
  };

  return (
    <div style={{ maxWidth: '780px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div>
        <h1 style={{ fontSize: '1.55rem', marginBottom: '4px' }}>Excel Stock Upload (UI Preview)</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
          Drag and drop an `.xlsx` or `.csv` file to preview the import workflow locally.
        </p>
      </div>

      <div
        className="card"
        onDragOver={(e) => {
          e.preventDefault();
          setDragActive(true);
        }}
        onDragLeave={() => setDragActive(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragActive(false);
          handleFile(e.dataTransfer.files?.[0]);
        }}
        style={{
          borderStyle: 'dashed',
          borderWidth: '2px',
          borderColor: dragActive ? 'var(--brand-teal)' : 'var(--border-strong)',
          backgroundColor: dragActive ? 'var(--brand-teal-soft)' : 'var(--bg-surface)',
          textAlign: 'center',
          padding: '48px 24px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '12px',
        }}
      >
        <UploadCloud size={40} style={{ color: 'var(--brand-teal)' }} />
        <h2 style={{ fontSize: '1.15rem' }}>Drop your stock Excel / CSV file here</h2>
        <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', maxWidth: '420px' }}>
          Supported formats: .xlsx, .xls, .csv. Files stay inside your browser and are not uploaded to any server.
        </p>
        <label className="btn btn-outline btn-sm" style={{ marginTop: '6px' }}>
          <span>Choose File</span>
          <input
            type="file"
            accept=".xlsx,.xls,.csv"
            className="sr-only"
            onChange={(e) => handleFile(e.target.files?.[0])}
          />
        </label>
      </div>

      {selectedFile && (
        <div className="card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '14px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <FileSpreadsheet size={26} style={{ color: 'var(--brand-teal)' }} />
            <div>
              <strong>{selectedFile.name}</strong>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                {selectedFile.sizeKB} KB · Local Browser Preview
              </div>
            </div>
          </div>

          <button type="button" className="btn btn-primary btn-sm" onClick={simulatePreviewImport}>
            <Play size={15} />
            <span>Simulate Preview Import</span>
          </button>
        </div>
      )}
    </div>
  );
}
