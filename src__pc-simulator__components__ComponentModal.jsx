import React, { useState } from 'react';
import { getComponent } from './src__pc-simulator__data__components.js';

// Jendela penjelasan interaktif untuk satu komponen
// Tombol: Pelajari Komponen | Lihat Animasi | Coba Pasang | Kembali ke Praktik
export default function ComponentModal({ componentId, onClose, onNavigate, onLearned }) {
  const [tab, setTab] = useState('info'); // info | animasi
  const [marked, setMarked] = useState(false);
  const comp = getComponent(componentId);

  if (!comp) return null;

  const handleLearned = () => {
    onLearned(comp.id);
    setMarked(true);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Tutup">✕</button>

        <div className="modal-head">
          <div className="modal-img-wrap">
            {tab === 'animasi' ? (
              <div className="anim-stage">
                <img src={comp.image} alt={comp.name} className="anim-img" />
                <div className="anim-scanline" />
                <div className="anim-badge">ANIMASI PEMASANGAN</div>
              </div>
            ) : (
              <img src={comp.image} alt={comp.name} className="modal-img" />
            )}
          </div>
          <div className="modal-title">
            <div className="chip">{comp.category}</div>
            <h2>{comp.name}</h2>
            <p className="modal-subtitle">{comp.subtitle}</p>
            <div className="modal-tabs">
              <button className={tab === 'info' ? 'active' : ''} onClick={() => setTab('info')}>Informasi</button>
              <button className={tab === 'animasi' ? 'active' : ''} onClick={() => setTab('animasi')}>Lihat Animasi</button>
            </div>
          </div>
        </div>

        <div className="modal-body">
          {tab === 'info' ? (
            <>
              <section>
                <h3>Pengertian</h3>
                <p>{comp.pengertian}</p>
              </section>
              <section>
                <h3>Fungsi Utama</h3>
                <ul className="func-list">
                  {comp.fungsi.map((f, i) => <li key={i}>{f}</li>)}
                </ul>
              </section>
              <section>
                <h3>Cara Kerja</h3>
                <p>{comp.caraKerja}</p>
              </section>
              <section>
                <h3>Lokasi Pemasangan</h3>
                <p>{comp.letak}</p>
              </section>
              <section>
                <h3>Cara Pemasangan</h3>
                <p>{comp.caraPasang}</p>
              </section>
              <section>
                <h3>Hubungan dengan Komponen Lain</h3>
                <p>{comp.hubungan}</p>
              </section>
              <section className="warn-box">
                <h3>⚠ Jika Tidak Terpasang dengan Benar</h3>
                <p>{comp.masalah}</p>
              </section>
              <section>
                <h3>Spesifikasi Dasar</h3>
                <div className="spec-table">
                  {comp.spesifikasi.map((s, i) => (
                    <div className="spec-row" key={i}>
                      <span>{s.label}</span><strong>{s.value}</strong>
                    </div>
                  ))}
                </div>
              </section>
              <section className="tip-box">
                <h3>💡 Tips Praktik</h3>
                <p>{comp.tips}</p>
              </section>
            </>
          ) : (
            <div className="anim-explain">
              <h3>Simulasi Pemasangan: {comp.name}</h3>
              <ol className="anim-steps">
                <li>Siapkan komponen dan pastikan area kerja bersih.</li>
                <li>Perhatikan posisi dan orientasi {comp.name}.</li>
                <li>{comp.caraPasang}</li>
                <li>Periksa kembali pemasangan sebelum melanjutkan ke tahap berikutnya.</li>
              </ol>
              <p className="anim-note">
                Animasi di atas menunjukkan posisi akhir {comp.name} pada sistem. Untuk praktik langsung,
                gunakan tombol <strong>Coba Pasang</strong> di bawah ini.
              </p>
            </div>
          )}
        </div>

        <div className="modal-actions">
          <button className="btn btn-primary" onClick={() => { onNavigate('learning', comp.id); onClose(); }}>
            Pelajari Komponen
          </button>
          <button className="btn btn-ghost" onClick={() => setTab('animasi')}>
            Lihat Animasi
          </button>
          <button className="btn btn-ghost" onClick={() => { onNavigate('tutorial', comp.id); onClose(); }}>
            Coba Pasang
          </button>
          <button className="btn btn-ghost" onClick={() => { onNavigate('simulator'); onClose(); }}>
            Kembali ke Praktik
          </button>
          <button
            className={`btn ${marked ? 'btn-success' : 'btn-outline'}`}
            onClick={handleLearned}
            disabled={marked}
          >
            {marked ? '✓ Sudah Dipelajari' : 'Tandai Selesai Dipelajari'}
          </button>
        </div>
      </div>
    </div>
  );
}
