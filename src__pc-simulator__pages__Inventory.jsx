import React from 'react';
import { COMPONENTS } from './src__pc-simulator__data__components.js';

export default function Inventory({ state, onOpenComponent }) {
  return (
    <div className="page">
      <div className="page-head">
        <div>
          <h1>Inventaris Hardware</h1>
          <p>12 komponen komputer yang tersedia di laboratorium virtual. Klik komponen untuk melihat detail lengkap.</p>
        </div>
        <div className="page-head-stat">{COMPONENTS.length} komponen</div>
      </div>

      <div className="comp-grid">
        {COMPONENTS.map((comp) => (
          <button key={comp.id} className="comp-card" onClick={() => onOpenComponent(comp.id)}>
            <div className="comp-card-img">
              <img src={comp.image} alt={comp.name} />
              <span className="order-badge">Tahap {comp.order}</span>
            </div>
            <div className="comp-card-body">
              <div className="comp-card-cat">{comp.category}</div>
              <strong>{comp.name}</strong>
              <span className="comp-card-sub">{comp.subtitle}</span>
              <span className="comp-card-desc">{comp.pengertian.slice(0, 90)}…</span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
