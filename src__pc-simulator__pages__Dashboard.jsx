import React from 'react';
import { COMPONENTS } from './src__pc-simulator__data__components.js';

export default function Dashboard({ state, onNavigate }) {
  const learnedCount = state.learned.length;
  const tutorialCount = Object.keys(state.tutorialDone).length;
  const practiceCount = state.practiceHistory.length;
  const lastQuiz = state.quizHistory[0];
  const progress = Math.round(((learnedCount + tutorialCount) / (COMPONENTS.length * 2)) * 100);

  return (
    <div className="page">
      <section className="hero">
        <div className="hero-text">
          <div className="chip">Laboratorium Virtual • Perakitan Komputer</div>
          <h1>Selamat datang di <span className="accent">PC Building Simulator</span></h1>
          <p>
            Halo, <strong>{state.settings.name}</strong>! Belajar mengenal, memahami, dan mempraktikkan
            perakitan komputer secara interaktif — dari motherboard sampai periferal.
          </p>
          <div className="hero-actions">
            <button className="btn btn-primary btn-lg" onClick={() => onNavigate('simulator')}>▶ Mulai Praktik</button>
            <button className="btn btn-ghost btn-lg" onClick={() => onNavigate('learning')}>Belajar Hardware</button>
            <button className="btn btn-ghost btn-lg" onClick={() => onNavigate('tutorial')}>Tutorial</button>
          </div>
          <div className="hero-progress">
            <div className="progress-label">
              <span>Progress Pembelajaran</span><strong>{progress}%</strong>
            </div>
            <div className="progress-bar"><div className="progress-fill" style={{ width: `${progress}%` }} /></div>
          </div>
        </div>
        <div className="hero-img">
          <img src="/pc-assets/casing.jpg" alt="Ilustrasi casing komputer 3D" />
          <div className="hero-img-caption">Casing PC — rumah bagi seluruh komponen</div>
        </div>
      </section>

      <section className="stat-grid">
        <div className="stat-card">
          <div className="stat-icon">◉</div>
          <div className="stat-value">{learnedCount}<span>/12</span></div>
          <div className="stat-label">Komponen Dipelajari</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">☰</div>
          <div className="stat-value">{tutorialCount}<span>/12</span></div>
          <div className="stat-label">Tahap Tutorial Selesai</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">✓</div>
          <div className="stat-value">{practiceCount}</div>
          <div className="stat-label">Praktik Diselesaikan</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">?</div>
          <div className="stat-value">{lastQuiz ? lastQuiz.score : '—'}</div>
          <div className="stat-label">Nilai Quiz Terakhir</div>
        </div>
      </section>

      <section className="panel">
        <h2>Jalur Belajar</h2>
        <p className="panel-sub">Ikuti urutan ini untuk pengalaman belajar terbaik:</p>
        <div className="path-grid">
          <button className="path-card" onClick={() => onNavigate('learning')}>
            <span className="path-num">01</span>
            <strong>Learning Center</strong>
            <span>Pelajari 12 komponen hardware beserta fungsi dan cara kerjanya.</span>
          </button>
          <button className="path-card" onClick={() => onNavigate('tutorial')}>
            <span className="path-num">02</span>
            <strong>Tutorial Perakitan</strong>
            <span>Ikuti panduan langkah demi langkah merakit PC dari nol.</span>
          </button>
          <button className="path-card" onClick={() => onNavigate('simulator')}>
            <span className="path-num">03</span>
            <strong>3D PC Simulator</strong>
            <span>Praktik langsung di simulator 3D interaktif.</span>
          </button>
          <button className="path-card" onClick={() => onNavigate('quiz')}>
            <span className="path-num">04</span>
            <strong>Quiz & Challenge</strong>
            <span>Uji pemahamanmu dan kejar nilai terbaik.</span>
          </button>
        </div>
      </section>
    </div>
  );
}
