import React from 'react';

export const MENU = [
  { id: 'dashboard', label: 'Dashboard', icon: '▦' },
  { id: 'learning', label: 'Learning Center', icon: '◉' },
  { id: 'simulator', label: '3D PC Simulator', icon: '⬡' },
  { id: 'tutorial', label: 'Tutorial Perakitan', icon: '☰' },
  { id: 'inventory', label: 'Inventaris Hardware', icon: '▤' },
  { id: 'quiz', label: 'Quiz Hardware', icon: '?' },
  { id: 'challenge', label: 'Challenge Mode', icon: '⚡' },
  { id: 'results', label: 'Hasil Praktik', icon: '✓' },
  { id: 'settings', label: 'Pengaturan', icon: '⚙' }
];

export default function Sidebar({ page, onNavigate, open, onClose }) {
  return (
    <>
      <div className={`sidebar-backdrop ${open ? 'show' : ''}`} onClick={onClose} />
      <aside className={`sidebar ${open ? 'open' : ''}`}>
        <div className="brand">
          <div className="brand-logo">PC</div>
          <div className="brand-text">
            <strong>PC BUILDING</strong>
            <span>SIMULATOR</span>
          </div>
          <button className="sidebar-close" onClick={onClose} aria-label="Tutup menu">✕</button>
        </div>

        <nav className="nav">
          {MENU.map((item) => (
            <button
              key={item.id}
              className={`nav-item ${page === item.id ? 'active' : ''}`}
              onClick={() => { onNavigate(item.id); onClose(); }}
            >
              <span className="nav-icon">{item.icon}</span>
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="sidebar-footer"><a href="/" style={{display:"block",color:"#ff6875",marginBottom:14,textDecoration:"none"}}>← Kembali ke Portofolio TKJ</a>
          <div className="sidebar-footer-title">Laboratorium Virtual</div>
          <div className="sidebar-footer-sub">Perakitan Komputer • TKJ / RPL</div>
        </div>
      </aside>
    </>
  );
}
