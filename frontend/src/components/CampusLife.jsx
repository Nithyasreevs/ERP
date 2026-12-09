import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { CAMPUS_LIFE } from '../data/instituteData';

export default function CampusLife() {
  const [startIdx, setStartIdx] = useState(0);
  const visibleCount = 4;

  const visibleItems = Array.from({ length: visibleCount }, (_, offset) => {
    return CAMPUS_LIFE[(startIdx + offset) % CAMPUS_LIFE.length];
  });

  const step = (dir) => {
    setStartIdx((prev) => (prev + dir + CAMPUS_LIFE.length) % CAMPUS_LIFE.length);
  };

  return (
    <section id="campus-life" className="campus-life-section">
      <div className="container">
        <h2 className="section-heading">CAMPUS LIFE</h2>

        <div className="campus-carousel-wrap">
          <button
            type="button"
            className="campus-arrow left"
            aria-label="Previous campus facility"
            onClick={() => step(-1)}
          >
            <ChevronLeft size={22} />
          </button>

          <div className="campus-cards-grid">
            {visibleItems.map((item) => (
              <article key={item.id} className="campus-card">
                <div className="campus-img-box">
                  <img src={item.image} alt={item.title} />
                </div>
                <div className="campus-caption">
                  <h3>{item.title}</h3>
                  <p>{item.subtitle}</p>
                </div>
              </article>
            ))}
          </div>

          <button
            type="button"
            className="campus-arrow right"
            aria-label="Next campus facility"
            onClick={() => step(1)}
          >
            <ChevronRight size={22} />
          </button>
        </div>

        <div className="campus-dots" role="tablist" aria-label="Campus life slides">
          {CAMPUS_LIFE.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={idx === startIdx}
              aria-label={`Show ${item.title}`}
              className={`campus-dot ${idx === startIdx ? 'active' : ''}`}
              onClick={() => setStartIdx(idx)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
