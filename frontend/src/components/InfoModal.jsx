import React, { useEffect, useState } from 'react';
import { X, CheckCircle2, GraduationCap, ShieldCheck, Calendar, MapPin } from 'lucide-react';
import { COURSES, ERP_ROLES, INSTITUTE_INFO } from '../data/instituteData';

export default function InfoModal({ modalState, onClose }) {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    course: COURSES[0].id,
    branch: INSTITUTE_INFO.branches[0].id,
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setSubmitted(false);
  }, [modalState]);

  useEffect(() => {
    if (!modalState) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [modalState, onClose]);

  if (!modalState) return null;

  const { type, data } = modalState;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !/^\d{10}$/.test(form.phone.replace(/\s+/g, ''))) {
      return;
    }
    setSubmitted(true);
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-panel">
        <button
          type="button"
          className="modal-close-btn"
          aria-label="Close modal"
          onClick={onClose}
        >
          <X size={20} />
        </button>

        {type === 'apply' && (
          <div>
            <h2 className="modal-title">Admission Enquiry 2026–27</h2>
            <p className="modal-subtitle">
              Oscar Institute of Science &amp; Management · Hotel Management &amp;
              Paramedical
            </p>
            {submitted ? (
              <div className="modal-success">
                <CheckCircle2 size={44} color="#16a34a" />
                <h3>Enquiry Submitted!</h3>
                <p>
                  Thank you, <strong>{form.name}</strong>. Our admissions desk will
                  contact you shortly on <strong>{form.phone}</strong>.
                </p>
                <button type="button" className="know-more-btn royal" onClick={onClose}>
                  Back to Home
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="enquiry-form">
                <label>
                  Student Name *
                  <input
                    type="text"
                    required
                    placeholder="Enter full name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                  />
                </label>
                <label>
                  10-Digit Mobile Number *
                  <input
                    type="tel"
                    required
                    pattern="\d{10}"
                    placeholder="e.g. 9876543210"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  />
                </label>
                <div className="form-two-col">
                  <label>
                    Programme Interested
                    <select
                      value={form.course}
                      onChange={(e) => setForm({ ...form, course: e.target.value })}
                    >
                      {COURSES.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.shortName} ({c.fee})
                        </option>
                      ))}
                    </select>
                  </label>
                  <label>
                    Preferred Campus
                    <select
                      value={form.branch}
                      onChange={(e) => setForm({ ...form, branch: e.target.value })}
                    >
                      {INSTITUTE_INFO.branches.map((b) => (
                        <option key={b.id} value={b.id}>
                          {b.name}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>
                <label>
                  Qualification / Message
                  <textarea
                    rows={3}
                    placeholder="e.g. 12th completed, seeking B.Sc. Catering details"
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                  />
                </label>
                <button type="submit" className="know-more-btn royal full">
                  Submit Admission Enquiry
                </button>
              </form>
            )}
          </div>
        )}

        {type === 'courses' && (
          <div>
            <h2 className="modal-title">
              <GraduationCap size={22} /> Programmes &amp; Fee Structure
            </h2>
            <p className="modal-subtitle">
              Recognized degree &amp; diploma programmes across Hotel Management and
              Paramedical Sciences.
            </p>
            <div className="modal-course-list">
              {(data ? [data] : COURSES).map((c) => (
                <div key={c.id} className="modal-course-card">
                  <div className="modal-course-head">
                    <div>
                      <span className="industry-tag">{c.dept}</span>
                      <h3>{c.name}</h3>
                    </div>
                    <div className="modal-course-fee">
                      <strong>{c.fee}</strong>
                      <small>{c.duration}</small>
                    </div>
                  </div>
                  <p className="modal-unis">
                    <strong>Affiliated Universities:</strong> {c.unis.join(', ')}
                  </p>
                  <ul className="modal-highlights">
                    {c.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}

        {type === 'erp' && (
          <div>
            <h2 className="modal-title">
              <ShieldCheck size={22} /> Oscar Institute ERP Portal
            </h2>
            <p className="modal-subtitle">
              Role-based campus operations across all 4 branches (Owner, Branch Head,
              Admin, Accountant &amp; Faculty).
            </p>
            <div className="erp-roles-grid">
              {ERP_ROLES.map((item) => (
                <div key={item.role} className="erp-role-card">
                  <span className="erp-role-badge">{item.badge}</span>
                  <h4>{item.role}</h4>
                  <p>{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {(type === 'news' || type === 'event') && data && (
          <div>
            <img src={data.image} alt={data.title} className="modal-banner-img" />
            <h2 className="modal-title" style={{ marginTop: '1rem' }}>
              {data.title}
            </h2>
            <div className="modal-meta-row">
              <span>
                <Calendar size={15} /> {data.fullDate || data.date}
              </span>
              {data.location && (
                <span>
                  <MapPin size={15} /> {data.location}
                </span>
              )}
            </div>
            <p className="modal-body-copy">{data.summary}</p>
          </div>
        )}

        {type === 'tour' && (
          <div>
            <h2 className="modal-title">Campus &amp; Practical Training Showcase</h2>
            <p className="modal-subtitle">
              Inside Oscar Institute’s Training Kitchens, F&amp;B Studios, and
              Paramedical Labs.
            </p>
            <img
              src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=1000&q=80"
              alt="Oscar Institute Training Kitchen"
              className="modal-banner-img"
            />
            <p className="modal-body-copy" style={{ marginTop: '1rem' }}>
              Students at Oscar Institute spend over 60% of their curriculum in live
              culinary stations, mock dining suites, clinical pathology labs, and
              hospital patient-care wards—building job-ready confidence from semester
              one.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
