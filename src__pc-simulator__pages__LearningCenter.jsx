import React, { useEffect, useState } from 'react';
import { COMPONENTS, getComponent } from './src__pc-simulator__data__components.js';

export default function LearningCenter({ state, onOpenComponent, onLearned, focusId, onFocusConsumed }) {
  const [selected, setSelected] = useState(null);
  const [filter, setFilter] = useState('Semua');

  useEffect(() => {
    if (focusId) {
      setSelected(focusId);
      onFocusConsumed();
    }
  }, [focusId]);

  const categories = ['Semua', ...new Set(COMPONENTS.map((c) => c.category))];
  const filtered = filter === 'Semua' ? COMPONENTS : COMPONENTS.filter((c) => c.category === filter);

  if (selected) {
    const comp = getComponent(selected);
    const isLearned = state.learned.includes(comp.id);
    return (
      <div className="page">
        <button className="btn btn-ghost back-btn" onClick={() => setSelected(null)}>← Kembali ke Daftar Materi</button>

        <div className="learn-detail">
          <div className="learn-detail-head">
            <img src={comp.image} alt={comp.name} />
            <div>
              <div className="chip">{comp.category}</div>
              <h1>{comp.name}</h1>
              <p className="learn-sub">{comp.subtitle}</p>
              <div className="learn-head-actions">
                <button
                  className={`btn ${isLearned ? 'btn-success' : 'btn-primary'}`}
                  onClick={() => onLearned(comp.id)}
                  disabled={isLearned}
                >
                  {isLearned ? '✓ Sudah Dipelajari' : 'Tandai Selesai Dipelajari'}
                </button>
                <button className="btn btn-ghost" onClick={() => onOpenComponent(comp.id)}>Lihat Jendela Interaktif</button>
              </div>
            </div>
          </div>

          <div className="learn-sections">
            <section><h3>Pengertian</h3><p>{comp.pengertian}</p></section>
            <section>
              <h3>Fungsi dan Kegunaan</h3>
              <ul className="func-list">{comp.fungsi.map((f, i) => <li key={i}>{f}</li>)}</ul>
            </section>
            <section><h3>Cara Kerja</h3><p>{comp.caraKerja}</p></section>
            <section><h3>Letak Pemasangan</h3><p>{comp.letak}</p></section>
            <section><h3>Cara Pemasangan dalam Simulasi</h3><p>{comp.caraPasang}</p></section>
            <section><h3>Hubungan dengan Komponen Lain</h3><p>{comp.hubungan}</p></section>
            <section className="warn-box">
              <h3>⚠ Contoh Masalah Jika Tidak Terpasang dengan Benar</h3><p>{comp.masalah}</p>
            </section>
            <section>
              <h3>Spesifikasi Dasar</h3>
              <div className="spec-table">
                {comp.spesifikasi.map((s, i) => (
                  <div className="spec-row" key={i}><span>{s.label}</span><strong>{s.value}</strong></div>
                ))}
              </div>
            </section>
            <section className="tip-box"><h3>💡 Tips Praktik</h3><p>{comp.tips}</p></section>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="page-head">
        <div>
          <h1>Learning Center</h1>
          <p>Mengenal Komponen Komputer — klik kartu untuk mempelajari materi lengkap setiap komponen.</p>
        </div>
        <div className="page-head-stat">{state.learned.length}/12 dipelajari</div>
      </div>

      <div className="filter-row">
        {categories.map((cat) => (
          <button key={cat} className={`filter-chip ${filter === cat ? 'active' : ''}`} onClick={() => setFilter(cat)}>
            {cat}
          </button>
        ))}
      </div>

      <div className="comp-grid">
        {filtered.map((comp) => {
          const learned = state.learned.includes(comp.id);
          return (
            <button key={comp.id} className={`comp-card ${learned ? 'learned' : ''}`} onClick={() => setSelected(comp.id)}>
              <div className="comp-card-img">
                <img src={comp.image} alt={comp.name} />
                {learned && <span className="learned-badge">✓ Dipelajari</span>}
              </div>
              <div className="comp-card-body">
                <div className="comp-card-cat">{comp.category}</div>
                <strong>{comp.name}</strong>
                <span className="comp-card-sub">{comp.subtitle}</span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
