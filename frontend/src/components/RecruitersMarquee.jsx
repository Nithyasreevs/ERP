import React from 'react';
import { RECRUITERS_ROW_1, RECRUITERS_ROW_2 } from '../data/instituteData';

export default function RecruitersMarquee() {
  const row1 = [...RECRUITERS_ROW_1, ...RECRUITERS_ROW_1];
  const row2 = [...RECRUITERS_ROW_2, ...RECRUITERS_ROW_2];

  return (
    <section id="recruiters" className="recruiters-section">
      <div className="container">
        <h2 className="section-heading">FEW OF OUR PRESTIGIOUS RECRUITERS</h2>
      </div>

      <div className="marquee-stack">
        <div className="marquee-row">
          <div className="animate-marquee-left">
            {row1.map((rec, idx) => (
              <div key={`r1-${idx}`} className="recruiter-pill">
                <span className="recruiter-name">{rec.name}</span>
                <small className="recruiter-sector">{rec.sector}</small>
              </div>
            ))}
          </div>
        </div>

        <div className="marquee-row">
          <div className="animate-marquee-right">
            {row2.map((rec, idx) => (
              <div key={`r2-${idx}`} className="recruiter-pill">
                <span className="recruiter-name">{rec.name}</span>
                <small className="recruiter-sector">{rec.sector}</small>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
