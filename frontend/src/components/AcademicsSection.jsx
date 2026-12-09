import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { COURSES } from '../data/instituteData';

const PROGRAM_CARDS = [
  {
    id: 'hm',
    label: 'Hotel Management',
    tagline: 'B.Sc. Catering & Diploma in Catering',
    image:
      'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=800&q=80',
    deptFilter: 'Hotel Management',
  },
  {
    id: 'para',
    label: 'Paramedical',
    tagline: 'DMLT & Health Care Assistant',
    image:
      'https://images.unsplash.com/photo-1582719471384-894fbb16e074?auto=format&fit=crop&w=800&q=80',
    deptFilter: 'Paramedical',
  },
  {
    id: 'training',
    label: 'Industrial Training',
    tagline: '5-Star Hotels & Multi-Specialty Hospitals',
    image:
      'https://images.unsplash.com/photo-1551632436-cbf8dd35adfa?auto=format&fit=crop&w=800&q=80',
    deptFilter: 'all',
  },
];

export default function AcademicsSection({ onOpenModal }) {
  const [activeCard, setActiveCard] = useState(0);

  return (
    <section id="academics" className="academics-section">
      <div className="container">
        <h2 className="section-heading">ACADEMICS</h2>

        <div className="academics-grid">
          {/* Left: Programs Offered & Animated-Style Summary Counters */}
          <div className="academics-left">
            <h3 className="academics-subheading">Programs Offered</h3>
            <p className="academics-desc">
              Career-driven degree and diploma programmes designed with university
              curriculum, practical assessments, and guided industrial internships.
            </p>

            <div className="acad-counters">
              <div className="acad-counter-item">
                <span className="acad-num">2</span>
                <div>
                  <strong>Schools</strong>
                  <small>Hotel Management &amp; Paramedical</small>
                </div>
              </div>
              <div className="acad-counter-item">
                <span className="acad-num">4</span>
                <div>
                  <strong>Core Programmes</strong>
                  <small>Degree &amp; Diploma Tracks</small>
                </div>
              </div>
              <div className="acad-counter-item">
                <span className="acad-num">4</span>
                <div>
                  <strong>University Ties</strong>
                  <small>Alagappa · Lingaya · BEST · BSS</small>
                </div>
              </div>
            </div>

            <div className="acad-course-pills">
              {COURSES.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  className="acad-course-btn"
                  onClick={() => onOpenModal('courses', c)}
                >
                  <span>
                    <strong>{c.shortName}</strong>
                    <small>{c.duration} · {c.fee}</small>
                  </span>
                  <ArrowRight size={16} />
                </button>
              ))}
            </div>
          </div>

          {/* Right: 3 Tall Vertical Photo Strip Cards (NEC style) */}
          <div className="academics-right">
            <div className="acad-cards-row">
              {PROGRAM_CARDS.map((card, idx) => (
                <button
                  key={card.id}
                  type="button"
                  className={`acad-strip-card ${activeCard === idx ? 'active' : ''}`}
                  onMouseEnter={() => setActiveCard(idx)}
                  onClick={() => onOpenModal('courses')}
                >
                  <img src={card.image} alt={card.label} />
                  <div className="acad-strip-overlay">
                    <strong>{card.label}</strong>
                    <span>{card.tagline}</span>
                  </div>
                </button>
              ))}
            </div>

            <div className="acad-dots" aria-hidden="true">
              {PROGRAM_CARDS.map((card, idx) => (
                <button
                  key={card.id}
                  type="button"
                  className={`acad-dot ${activeCard === idx ? 'active' : ''}`}
                  onClick={() => setActiveCard(idx)}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
