import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { HERO_SLIDES } from '../data/instituteData';

export default function HeroSection({ onOpenModal }) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  const slide = HERO_SLIDES[current];

  const prevSlide = () =>
    setCurrent((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  const nextSlide = () =>
    setCurrent((prev) => (prev + 1) % HERO_SLIDES.length);

  return (
    <section className="hero-section" aria-label="Featured Highlights">
      <div
        className="hero-slide"
        style={{ backgroundImage: `${slide.gradient}, url(${slide.image})` }}
      >
        <div className="container hero-content">
          <span className="hero-badge">{slide.badge}</span>
          <p className="hero-eyebrow">{slide.eyebrow}</p>
          <h1 className="hero-headline">{slide.headline}</h1>
          <p className="hero-subtext">{slide.subtext}</p>
          <p className="hero-caption">{slide.caption}</p>

          <div className="hero-cta-row">
            <a href="#academics" className="hero-cta-btn primary">
              Explore Courses
            </a>
            <button
              type="button"
              className="hero-cta-btn accent"
              onClick={() => onOpenModal('apply')}
            >
              Apply Online 2026–27
            </button>
            <a href="#placements" className="hero-cta-btn primary">
              Placement Statistics
            </a>
            <button
              type="button"
              className="hero-cta-btn outline"
              onClick={() => onOpenModal('erp')}
            >
              Institute ERP Login
            </button>
          </div>
        </div>

        <button
          type="button"
          className="hero-arrow left"
          aria-label="Previous slide"
          onClick={prevSlide}
        >
          <ChevronLeft size={28} />
        </button>
        <button
          type="button"
          className="hero-arrow right"
          aria-label="Next slide"
          onClick={nextSlide}
        >
          <ChevronRight size={28} />
        </button>

        <div className="hero-dots" role="tablist" aria-label="Slide selector">
          {HERO_SLIDES.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={idx === current}
              aria-label={`Go to slide ${idx + 1}`}
              className={`hero-dot ${idx === current ? 'active' : ''}`}
              onClick={() => setCurrent(idx)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
