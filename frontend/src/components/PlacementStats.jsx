import React from 'react';
import { PLACEMENT_STATS } from '../data/instituteData';

export default function PlacementStats() {
  return (
    <section id="placements" className="placement-stats-section">
      <div className="container">
        <h2 className="section-heading">PLACEMENT STATISTICS</h2>
        <div className="stats-cards-grid">
          {PLACEMENT_STATS.map((item) => (
            <div key={item.id} className="pstat-outer">
              <div className="pstat-squircle">
                <span
                  className="pstat-pill"
                  style={{ backgroundColor: item.badgeColor }}
                >
                  {item.badge}
                </span>
                <strong className="pstat-label">{item.label}</strong>
                <small className="pstat-sub">{item.sub}</small>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
