import React from 'react';
import { Play, Award, Building2, Stethoscope, UtensilsCrossed } from 'lucide-react';

export default function WhyOscar({ onOpenModal }) {
  return (
    <section id="why-oscar" className="why-section">
      <div className="container why-grid">
        {/* Left: Interactive Campus Tour / Video Preview Card */}
        <div className="why-media-card">
          <img
            src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=1000&q=80"
            alt="Oscar Institute Culinary and Paramedical Practical Training"
            className="why-media-img"
          />
          <div className="why-media-overlay">
            <button
              type="button"
              className="why-play-btn"
              aria-label="Open Campus & Practical Lab Highlights"
              onClick={() => onOpenModal('tour')}
            >
              <Play size={28} fill="currentColor" />
            </button>
            <div className="why-media-caption">
              <strong>Campus &amp; Practical Labs Showcase</strong>
              <span>Vellore · 4 Campuses · Hospitality &amp; Healthcare</span>
            </div>
          </div>
        </div>

        {/* Right: WHY OSCAR ? Institutional Overview */}
        <div className="why-text-col">
          <h2 className="why-heading">WHY OSCAR ?</h2>
          <p className="why-paragraph">
            <strong>Oscar Institute of Science &amp; Management</strong> stands as a
            career-focused institution dedicated to{' '}
            <strong>Hotel Management &amp; Catering Technology</strong> and{' '}
            <strong>Paramedical Sciences</strong>. Guided by our motto{' '}
            <em>“We hope a brightful future”</em>, every program combines classroom
            theory with verified weekly practicals across our multi-branch campuses.
          </p>
          <p className="why-paragraph">
            Offering degree and diploma pathways affiliated with{' '}
            <strong>Alagappa, Lingaya, BEST, and BSS</strong>, the institute bridges
            academic rigor with live training kitchens, F&amp;B service suites,
            clinical biochemistry labs, and hospital ward internships—backed by a
            transparent digital ERP for students, parents, and faculty.
          </p>

          <div className="why-mini-pillars">
            <div className="pillar-chip">
              <UtensilsCrossed size={18} />
              <span>Commercial Kitchens &amp; F&amp;B Labs</span>
            </div>
            <div className="pillar-chip">
              <Stethoscope size={18} />
              <span>Clinical &amp; IV Therapy Labs</span>
            </div>
            <div className="pillar-chip">
              <Building2 size={18} />
              <span>4 Campus Branches</span>
            </div>
            <div className="pillar-chip">
              <Award size={18} />
              <span>95%+ Placement Support</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
