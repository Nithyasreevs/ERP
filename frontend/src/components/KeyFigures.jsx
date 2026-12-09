import React from 'react';
import { KEY_FIGURES } from '../data/instituteData';

export default function KeyFigures() {
  return (
    <section className="key-figures-section" aria-label="Institutional Key Figures">
      <div className="container key-figures-grid">
        {KEY_FIGURES.map((fig) => (
          <div key={fig.label} className="key-fig-item">
            <div className="key-fig-value">{fig.value}</div>
            <div className="key-fig-label">{fig.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
