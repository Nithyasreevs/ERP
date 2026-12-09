import React from 'react';
import { Calendar, ArrowRight } from 'lucide-react';
import { EVENTS_ITEMS, NEWS_ITEMS } from '../data/instituteData';

export default function NewsEvents({ onOpenModal }) {
  return (
    <section id="news-events" className="news-events-wrapper">
      {/* NEWS SECTION */}
      <div className="news-section">
        <div className="container">
          <div className="section-header-bar">
            <h2 className="section-heading inline">NEWS</h2>
            <button
              type="button"
              className="view-more-btn"
              onClick={() => onOpenModal('news', NEWS_ITEMS[0])}
            >
              <span>View More News</span>
              <ArrowRight size={15} />
            </button>
          </div>

          <div className="news-grid">
            {NEWS_ITEMS.map((item) => (
              <article key={item.id} className="news-card">
                <div className="news-thumb">
                  <img src={item.image} alt={item.title} />
                  <span className="news-cat-pill">{item.category}</span>
                </div>
                <div className="news-card-body">
                  <h3>{item.title}</h3>
                  <div className="news-date">{item.date}</div>
                  <button
                    type="button"
                    className="know-more-btn dark"
                    onClick={() => onOpenModal('news', item)}
                  >
                    Know more
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* EVENTS SECTION (Tall Deep-Navy Cards with Crimson Ribbon Badges) */}
      <div className="events-section">
        <div className="container">
          <div className="section-header-bar">
            <h2 className="section-heading inline">EVENTS</h2>
            <button
              type="button"
              className="view-more-btn"
              onClick={() => onOpenModal('event', EVENTS_ITEMS[0])}
            >
              <span>View More Events</span>
              <ArrowRight size={15} />
            </button>
          </div>

          <div className="events-grid">
            {EVENTS_ITEMS.map((ev) => (
              <article key={ev.id} className="event-card">
                <div className="event-thumb-wrap">
                  <img src={ev.image} alt={ev.title} className="event-thumb" />
                  <div className="event-date-ribbon" aria-label={ev.fullDate}>
                    <strong>{ev.day}</strong>
                    <span>{ev.month}</span>
                  </div>
                </div>
                <div className="event-card-body">
                  <h3>{ev.title}</h3>
                  <div className="event-date-line">
                    <Calendar size={14} />
                    <span>{ev.fullDate}</span>
                  </div>
                  <button
                    type="button"
                    className="know-more-btn royal"
                    onClick={() => onOpenModal('event', ev)}
                  >
                    Know more
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
