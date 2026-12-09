import React from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Facebook,
  Instagram,
  Youtube,
  Linkedin,
  Twitter,
  ExternalLink,
} from 'lucide-react';
import { INSTITUTE_INFO } from '../data/instituteData';

export default function Footer({ onOpenModal }) {
  return (
    <footer id="footer" className="site-footer">
      <div className="footer-main">
        <div className="container footer-grid">
          {/* Col 1: Logo & Contact Details */}
          <div className="footer-col">
            <div className="footer-brand">
              <img
                src="/oscar-logo.jpg"
                alt="Oscar Institute of Science and Management"
                className="footer-logo"
              />
              <div>
                <h3>OSCAR</h3>
                <span>Institute of Science &amp; Management</span>
              </div>
            </div>
            <p className="footer-motto">“{INSTITUTE_INFO.tagline}”</p>
            <ul className="footer-contact-list">
              <li>
                <MapPin size={16} />
                <span>{INSTITUTE_INFO.branches[0].address}</span>
              </li>
              <li>
                <Phone size={16} />
                <span>{INSTITUTE_INFO.phone}</span>
              </li>
              <li>
                <Mail size={16} />
                <span>{INSTITUTE_INFO.email}</span>
              </li>
            </ul>
          </div>

          {/* Col 2: Quick Links */}
          <div className="footer-col">
            <h4 className="footer-heading">Quick Links</h4>
            <ul className="footer-links">
              <li>
                <a href="#why-oscar">About Oscar Institute</a>
              </li>
              <li>
                <a
                  href="#academics"
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenModal('courses');
                  }}
                >
                  Courses &amp; Fee Structure
                </a>
              </li>
              <li>
                <a
                  href="#top"
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenModal('apply');
                  }}
                >
                  Online Admission Enquiry
                </a>
              </li>
              <li>
                <a href="#placements">Placement Statistics</a>
              </li>
              <li>
                <a href="#training-centers">Culinary &amp; Clinical Labs</a>
              </li>
              <li>
                <a href="#campus-life">Campus Life &amp; Hostels</a>
              </li>
              <li>
                <a href="#news-events">News &amp; Events</a>
              </li>
            </ul>
          </div>

          {/* Col 3: Portals & Branches */}
          <div className="footer-col">
            <h4 className="footer-heading">Institute Portals</h4>
            <ul className="footer-links">
              <li>
                <a
                  href="#erp"
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenModal('erp');
                  }}
                >
                  Oscar ERP Login (Staff &amp; Admin)
                </a>
              </li>
              <li>
                <a
                  href="#erp"
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenModal('erp');
                  }}
                >
                  Fee Collection &amp; Receipts Desk
                </a>
              </li>
              <li>
                <a
                  href="#erp"
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenModal('erp');
                  }}
                >
                  Student Smart ID Cards
                </a>
              </li>
              <li>
                <a
                  href="#erp"
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenModal('erp');
                  }}
                >
                  Syllabus &amp; Practical Tracker
                </a>
              </li>
              <li>
                <a href="#recruiters">Industry &amp; Hospital Partners</a>
              </li>
            </ul>

            <div className="footer-socials">
              <a href="#top" aria-label="LinkedIn">
                <Linkedin size={16} />
              </a>
              <a href="#top" aria-label="Facebook">
                <Facebook size={16} />
              </a>
              <a href="#top" aria-label="Instagram">
                <Instagram size={16} />
              </a>
              <a href="#top" aria-label="YouTube">
                <Youtube size={16} />
              </a>
              <a href="#top" aria-label="Twitter">
                <Twitter size={16} />
              </a>
            </div>
          </div>

          {/* Col 4: Campus Branches / Map Card */}
          <div className="footer-col">
            <h4 className="footer-heading">Our Campuses</h4>
            <div className="footer-branch-box">
              {INSTITUTE_INFO.branches.map((b) => (
                <div key={b.id} className="footer-branch-item">
                  <strong>{b.name}</strong>
                  <span>{b.address}</span>
                </div>
              ))}
              <a
                href="https://maps.google.com/?q=Vellore,Tamil+Nadu"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-map-link"
              >
                <span>Open Vellore Campus on Maps</span>
                <ExternalLink size={14} />
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <span>
            Copyright © {new Date().getFullYear()} {INSTITUTE_INFO.name}. All Rights
            Reserved.
          </span>
          <span>Hotel Management &amp; Paramedical Sciences · ERP Ready</span>
        </div>
      </div>
    </footer>
  );
}
