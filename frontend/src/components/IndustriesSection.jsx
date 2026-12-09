import React from 'react';
import { TRAINING_CENTERS } from '../data/instituteData';

export default function IndustriesSection() {
  return (
    <section id="training-centers" className="industries-section">
      <div className="container">
        <h2 className="section-heading">PRACTICAL LABS &amp; CENTRES @ OSCAR</h2>

        <div className="industries-box">
          {TRAINING_CENTERS.map((center) => (
            <article key={center.id} className="industry-item">
              <div className="industry-media">
                <img src={center.image} alt={center.name} />
              </div>
              <div className="industry-body">
                <span className="industry-tag">{center.tag}</span>
                <h3>{center.name}</h3>
                <p>{center.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
