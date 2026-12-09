import React, { useState } from 'react';
import { Check, ChevronLeft, ChevronRight } from 'lucide-react';
import { LEADERSHIP, VISION_MISSION } from '../data/instituteData';

export default function VisionMission() {
  const [leaderIdx, setLeaderIdx] = useState(0);
  const leader = LEADERSHIP[leaderIdx];

  const stepLeader = (dir) => {
    setLeaderIdx((prev) => (prev + dir + LEADERSHIP.length) % LEADERSHIP.length);
  };

  return (
    <section id="vision-mission" className="vision-mission-section">
      <div className="container vm-grid">
        {/* Left: Vision & Mission with orange rounded-square checkmarks */}
        <div className="vm-left">
          <h2 className="vm-title">Vision</h2>
          <p className="vm-vision-text">{VISION_MISSION.vision}</p>

          <h2 className="vm-title" style={{ marginTop: '2rem' }}>
            Mission
          </h2>
          <ul className="vm-mission-list">
            {VISION_MISSION.missions.map((text, idx) => (
              <li key={idx} className="vm-mission-item">
                <span className="vm-check-badge" aria-hidden="true">
                  <Check size={15} strokeWidth={3} />
                </span>
                <span>{text}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Right: Leadership Portrait Carousel */}
        <div className="vm-right">
          <div className="leader-card">
            <img
              src={leader.image}
              alt={`${leader.name} - ${leader.role}`}
              className="leader-photo"
            />
            <button
              type="button"
              className="leader-nav left"
              aria-label="Previous leader"
              onClick={() => stepLeader(-1)}
            >
              <ChevronLeft size={20} />
            </button>
            <button
              type="button"
              className="leader-nav right"
              aria-label="Next leader"
              onClick={() => stepLeader(1)}
            >
              <ChevronRight size={20} />
            </button>
            <div className="leader-caption">
              <h3>{leader.name}</h3>
              <span>{leader.role}</span>
              <p>{leader.quote}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
