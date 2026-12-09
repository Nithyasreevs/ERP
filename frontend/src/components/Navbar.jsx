import React, { useState } from 'react';
import {
  ChevronDown,
  Headphones,
  Menu,
  X,
  Facebook,
  Instagram,
  Youtube,
  Linkedin,
  Twitter,
  ShieldCheck,
} from 'lucide-react';
import { INSTITUTE_INFO } from '../data/instituteData';

const NAV_ITEMS = [
  { label: 'Home', href: '#top' },
  {
    label: 'About Us',
    href: '#why-oscar',
    dropdown: [
      { label: 'Why Oscar?', href: '#why-oscar' },
      { label: 'Vision & Mission', href: '#vision-mission' },
      { label: 'Leadership', href: '#vision-mission' },
      { label: 'Campus Branches', href: '#footer' },
    ],
  },
  {
    label: 'Academics',
    href: '#academics',
    dropdown: [
      { label: 'Programs Offered', href: '#academics' },
      { label: 'Practical Labs & Studios', href: '#training-centers' },
      { label: 'University Affiliations', href: '#academics' },
    ],
  },
  {
    label: 'Departments',
    href: '#academics',
    dropdown: [
      { label: 'Hotel Management & Catering', href: '#academics' },
      { label: 'Paramedical Sciences', href: '#academics' },
    ],
  },
  {
    label: 'Courses',
    href: '#academics',
    action: 'courses',
  },
  {
    label: 'Admissions',
    href: '#top',
    action: 'apply',
  },
  {
    label: 'Placements',
    href: '#placements',
    dropdown: [
      { label: 'Placement Statistics', href: '#placements' },
      { label: 'Prestigious Recruiters', href: '#recruiters' },
      { label: 'Industrial Training', href: '#training-centers' },
    ],
  },
  {
    label: 'Campus Life',
    href: '#campus-life',
  },
  {
    label: 'News & Events',
    href: '#news-events',
  },
  {
    label: 'ERP Portal',
    href: '#erp',
    action: 'erp',
  },
  {
    label: 'Contact',
    href: '#footer',
  },
];

export default function Navbar({ onOpenModal }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);

  const handleAction = (e, item) => {
    if (item.action) {
      e.preventDefault();
      onOpenModal(item.action);
      setMobileOpen(false);
      setOpenDropdown(null);
    } else {
      setMobileOpen(false);
      setOpenDropdown(null);
    }
  };

  return (
    <header id="top" className="site-header">
      {/* Top Utility Strip (NEC style) */}
      <div className="utility-bar">
        <div className="container utility-inner">
          <div className="utility-left">
            <span>{INSTITUTE_INFO.location}</span>
          </div>
          <div className="utility-right">
            <button
              type="button"
              className="utility-link helpdesk-link"
              onClick={() => onOpenModal('apply')}
            >
              <Headphones size={15} />
              <span>Help Desk &amp; Enquiry</span>
            </button>
            <button
              type="button"
              className="utility-link erp-quick-btn"
              onClick={() => onOpenModal('erp')}
            >
              <ShieldCheck size={15} />
              <span>Institute ERP Portal</span>
            </button>
          </div>
        </div>
      </div>

      {/* Brand & Affiliation Header */}
      <div className="brand-header">
        <div className="container brand-header-inner">
          <a href="#top" className="brand-identity">
            <img
              src="/oscar-logo.jpg"
              alt="Oscar Institute of Science and Management Logo"
              className="brand-logo-img"
            />
            <div className="brand-text">
              <span className="brand-title-top">OSCAR</span>
              <span className="brand-title-sub">
                Institute of Science &amp; Management
              </span>
              <span className="brand-motto">
                “{INSTITUTE_INFO.tagline}” · {INSTITUTE_INFO.subtitle}
              </span>
            </div>
          </a>

          <div className="brand-right-badges">
            <div className="social-row" aria-label="Social Media">
              <a href="#footer" aria-label="LinkedIn" className="social-pill li">
                <Linkedin size={15} />
              </a>
              <a href="#footer" aria-label="Facebook" className="social-pill fb">
                <Facebook size={15} />
              </a>
              <a href="#footer" aria-label="Instagram" className="social-pill ig">
                <Instagram size={15} />
              </a>
              <a href="#footer" aria-label="YouTube" className="social-pill yt">
                <Youtube size={15} />
              </a>
              <a href="#footer" aria-label="Twitter" className="social-pill tw">
                <Twitter size={15} />
              </a>
            </div>

            <div className="affil-badge">
              <small>AFFILIATED TO</small>
              <strong>{INSTITUTE_INFO.affiliations}</strong>
            </div>

            <button
              type="button"
              className="admission-pill-btn"
              onClick={() => onOpenModal('apply')}
            >
              ADMISSIONS 2026–27
            </button>
          </div>

          <button
            type="button"
            className="mobile-menu-toggle"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Deep Navy Navigation Bar */}
      <nav className="main-navbar" aria-label="Primary Navigation">
        <div className="container">
          <ul className={`nav-list ${mobileOpen ? 'open' : ''}`}>
            {NAV_ITEMS.map((item) => {
              const hasDrop = Boolean(item.dropdown);
              const isOpen = openDropdown === item.label;
              return (
                <li
                  key={item.label}
                  className={`nav-item ${hasDrop ? 'has-dropdown' : ''} ${isOpen ? 'open' : ''}`}
                  onMouseEnter={() => hasDrop && setOpenDropdown(item.label)}
                  onMouseLeave={() => hasDrop && setOpenDropdown(null)}
                >
                  <a
                    href={item.href}
                    className="nav-link"
                    onClick={(e) => {
                      if (hasDrop && mobileOpen) {
                        e.preventDefault();
                        setOpenDropdown(isOpen ? null : item.label);
                      } else {
                        handleAction(e, item);
                      }
                    }}
                  >
                    <span>{item.label}</span>
                    {hasDrop && <ChevronDown size={14} className="nav-chevron" />}
                  </a>
                  {hasDrop && (
                    <ul className="dropdown-menu">
                      {item.dropdown.map((sub) => (
                        <li key={sub.label}>
                          <a
                            href={sub.href}
                            className="dropdown-link"
                            onClick={() => {
                              setMobileOpen(false);
                              setOpenDropdown(null);
                            }}
                          >
                            {sub.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </nav>
    </header>
  );
}
