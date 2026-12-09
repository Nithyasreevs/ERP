import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { FLASH_NEWS } from '../data/instituteData';

export default function FlashNews({ onOpenModal }) {
  const [paused, setPaused] = useState(false);
  const [highlightIdx, setHighlightIdx] = useState(0);

  const items = [...FLASH_NEWS, ...FLASH_NEWS];

  const handleStep = (dir) => {
    setHighlightIdx((prev) => (prev + dir + FLASH_NEWS.length) % FLASH_NEWS.length);
  };

  return (
    <section className="flash-news-bar" aria-label="Flash News">
      <div className="flash-label">Flash News</div>
      <div className="flash-viewport">
        <div className={`ticker-track ${paused ? 'paused' : ''}`}>
          {items.map((item, idx) => (
            <button
              key={`${item.id}-${idx}`}
              type="button"
              className={`flash-item ${
                idx % FLASH_NEWS.length === highlightIdx ? 'active' : ''
              }`}
              onClick={() => onOpenModal(item.action)}
            >
              {item.isNew && <span className="new-pill">NEW</span>}
              <span>{item.text}</span>
              <span className="flash-sep" aria-hidden="true">
                |
              </span>
            </button>
          ))}
        </div>
      </div>
      <div className="flash-controls">
        <button
          type="button"
          className="flash-ctrl-btn"
          aria-label="Previous announcement"
          onClick={() => handleStep(-1)}
        >
          <ChevronLeft size={15} />
        </button>
        <button
          type="button"
          className="flash-ctrl-btn"
          aria-label={paused ? 'Resume ticker' : 'Pause ticker'}
          onClick={() => setPaused((p) => !p)}
        >
          {paused ? <Play size={13} /> : <Pause size={13} />}
        </button>
        <button
          type="button"
          className="flash-ctrl-btn"
          aria-label="Next announcement"
          onClick={() => handleStep(1)}
        >
          <ChevronRight size={15} />
        </button>
      </div>
    </section>
  );
}
