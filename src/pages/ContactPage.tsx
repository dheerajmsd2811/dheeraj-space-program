import React, { useEffect, useRef, useState } from 'react';
import { CheckCircle2, ExternalLink, Mail, MapPin, Phone, Radio, Send } from 'lucide-react';
import { PROFILE, SITE_URL } from '../data/profile';
import { useRouter } from '../lib/router';
import { usePageSeo } from '../lib/seo';
import { PlanetarySphere } from '../components/home/PlanetarySphere';
import './Pages.css';

const PROJECT_TYPES = [
  'General Inquiry',
  'UI/UX Design',
  'Web Development',
  'Shopify Development',
  'Responsive Design',
  'CMS Development',
  'Website Management',
];

export const ContactPage: React.FC = () => {
  const { search } = useRouter();
  const startedAtRef = useRef<number>(Date.now());

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [projectType, setProjectType] = useState('General Inquiry');
  const [budget, setBudget] = useState('');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [statusError, setStatusError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<{ id: string; mode: string; receivedAt: string } | null>(null);
  const [showMap, setShowMap] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(search);
    const svc = params.get('service');
    if (svc) {
      const match = PROJECT_TYPES.find((t) => t.toLowerCase() === svc.toLowerCase());
      if (match) setProjectType(match);
    }
  }, [search]);

  usePageSeo({
    title: 'Deep Space Communications (Contact) — Hire Dheeraj Kumar | Bengaluru',
    description:
      'Contact Dheeraj Kumar for WordPress, Shopify, UI/UX design, or custom frontend web development in Bangalore, India, Australia, and the UAE.',
    canonicalPath: '/contact/',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'ContactPage',
      url: `${SITE_URL}/contact/`,
      mainEntity: {
        '@type': 'Person',
        name: PROFILE.name,
        email: PROFILE.email,
        telephone: PROFILE.phone,
      },
    },
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusError(null);

    if (!name.trim() || !email.trim() || message.trim().length < 5) {
      setStatusError('Please provide your name, a valid email address, and a brief project message (5+ chars).');
      return;
    }

    setSubmitting(true);
    try {
      const resp = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          company: company.trim(),
          projectType,
          budget: budget.trim(),
          message: message.trim(),
          _gotcha: honeypot,
          _startedAt: startedAtRef.current,
        }),
      });
      const data = await resp.json().catch(() => ({ ok: false, error: 'Unexpected server response.' }));

      if (!resp.ok || !data?.ok) {
        setStatusError(data?.error || 'Transmission failed. Please email dheerajmsd2404@gmail.com directly.');
        return;
      }

      setConfirmation({
        id: data.id || 'DSP-TX',
        mode: data.mode || 'relay',
        receivedAt: data.receivedAt || new Date().toISOString(),
      });
      setName('');
      setEmail('');
      setCompany('');
      setBudget('');
      setMessage('');
    } catch {
      setStatusError('Network uplink unreachable. Please email dheerajmsd2404@gmail.com directly.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="page-shell">
      <section className="container page-hero">
        <div className="page-hero__top">
          <PlanetarySphere variant="station" size={112} label="Deep Space Station — Contact" />
          <div className="page-hero__title-wrap">
            <span className="telemetry-label telemetry-label--orange">
              <Radio size={14} aria-hidden="true" />
              DEEP SPACE STATION · COMMUNICATIONS UPLINK
            </span>
            <h1 className="display-xl">MISSION CONTROL IS READY TO HEAR FROM YOU.</h1>
            <p className="lead-copy page-hero__sub">
              Have a project worth exploring? Let’s turn the next big idea into reality.
            </p>
          </div>
        </div>
      </section>

      <section className="container">
        <div className="contact-grid">
          {/* Direct Channels + Satellite Visual + Lazy Map */}
          <div style={{ display: 'grid', gap: 20 }}>
            <article className="mission-panel panel-corners" style={{ padding: 24, display: 'grid', gap: 14 }}>
              <span className="telemetry-label">DIRECT CHANNELS</span>
              <a
                href={`mailto:${PROFILE.email}`}
                style={{ display: 'flex', alignItems: 'center', gap: 10, color: 'var(--text-orbital)' }}
              >
                <Mail size={16} color="#8CCBFF" aria-hidden="true" />
                <span>{PROFILE.email}</span>
              </a>
              <a
                href={PROFILE.phoneHref}
                style={{ display: 'flex', alignItems: 'center', gap: 10, color: 'var(--text-orbital)' }}
              >
                <Phone size={16} color="#8CCBFF" aria-hidden="true" />
                <span>{PROFILE.phone}</span>
              </a>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: 'var(--text-silver)' }}>
                <MapPin size={16} color="#FC3D21" aria-hidden="true" />
                <span>
                  {PROFILE.location} · <span className="font-mono">{PROFILE.coordinates}</span>
                </span>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, paddingTop: 6 }}>
                {PROFILE.socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="tag-chip"
                  >
                    {s.label}: {s.handle}
                    <ExternalLink size={11} aria-hidden="true" />
                  </a>
                ))}
              </div>
            </article>

            {/* Satellite Signal Visualization */}
            <article className="mission-panel" style={{ padding: 22 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                <span className="telemetry-label">DEEP SPACE RELAY · BENGALURU</span>
                <span className="font-mono" style={{ fontSize: '0.68rem', color: 'var(--accent-cyan)' }}>
                  SIGNAL LOCKED
                </span>
              </div>

              <svg viewBox="0 0 360 120" width="100%" height="110" aria-hidden="true" style={{ marginBottom: 12 }}>
                <circle cx="62" cy="96" r="54" fill="rgba(22,58,99,0.55)" stroke="#8CCBFF" strokeWidth="1" />
                <path d="M 110 74 Q 190 22 280 42" fill="none" stroke="#FC3D21" strokeDasharray="5 5" strokeWidth="1.5" />
                <circle cx="288" cy="42" r="10" fill="none" stroke="rgba(92,225,230,0.4)" />
                <circle cx="288" cy="42" r="18" fill="none" stroke="rgba(92,225,230,0.2)" />
                <rect x="282" y="37" width="12" height="10" fill="#F3F5F7" />
                <rect x="266" y="40" width="14" height="4" fill="#8CCBFF" />
                <rect x="296" y="40" width="14" height="4" fill="#8CCBFF" />
              </svg>

              {!showMap ? (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                  <button type="button" className="btn btn-secondary" onClick={() => setShowMap(true)}>
                    <MapPin size={14} aria-hidden="true" />
                    Load Interactive Map
                  </button>
                  <a href={PROFILE.mapUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                    Open Google Maps
                    <ExternalLink size={13} aria-hidden="true" />
                  </a>
                </div>
              ) : (
                <iframe
                  title="Bengaluru location map"
                  src={PROFILE.mapEmbedUrl}
                  width="100%"
                  height="220"
                  style={{ border: '1px solid rgba(140,203,255,0.25)', borderRadius: 8 }}
                  loading="lazy"
                />
              )}
            </article>
          </div>

          {/* Mission Transmission Form */}
          <div className="mission-panel panel-corners" style={{ padding: 'clamp(22px, 3.5vw, 34px)' }}>
            <span className="telemetry-label telemetry-label--orange">INITIATE TRANSMISSION</span>
            <h2 className="display-md" style={{ margin: '8px 0 18px' }}>Send a Project Brief</h2>

            {confirmation ? (
              <div
                role="status"
                aria-live="polite"
                style={{
                  padding: 24,
                  borderRadius: 10,
                  background: 'rgba(16, 40, 56, 0.55)',
                  border: '1px solid rgba(92, 225, 230, 0.45)',
                  display: 'grid',
                  gap: 12,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: 'var(--accent-cyan)' }}>
                  <CheckCircle2 size={22} aria-hidden="true" />
                  <strong className="font-mono" style={{ letterSpacing: '0.1em' }}>
                    TRANSMISSION CONFIRMED · {confirmation.id}
                  </strong>
                </div>
                <p style={{ margin: 0, color: 'var(--text-orbital)' }}>
                  Your brief has been logged cleanly ({confirmation.mode}). Dheeraj will review your requirements and
                  reply directly.
                </p>
                <button
                  type="button"
                  className="btn btn-secondary"
                  style={{ justifySelf: 'start' }}
                  onClick={() => setConfirmation(null)}
                >
                  Send Another Transmission
                </button>
              </div>
            ) : (
              <form className="space-form" onSubmit={handleSubmit} noValidate>
                {/* Anti-spam honeypot */}
                <div className="sr-only" aria-hidden="true">
                  <label htmlFor="contact-gotcha">Leave empty</label>
                  <input
                    id="contact-gotcha"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </div>

                <div className="space-form__row">
                  <div className="space-field">
                    <label htmlFor="contact-name">Name *</label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      maxLength={120}
                      autoComplete="name"
                      placeholder="Your full name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                  </div>
                  <div className="space-field">
                    <label htmlFor="contact-email">Email *</label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      maxLength={180}
                      autoComplete="email"
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                </div>

                <div className="space-form__row">
                  <div className="space-field">
                    <label htmlFor="contact-company">Company (optional)</label>
                    <input
                      id="contact-company"
                      name="company"
                      type="text"
                      maxLength={120}
                      autoComplete="organization"
                      placeholder="Organization or brand"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                    />
                  </div>
                  <div className="space-field">
                    <label htmlFor="contact-type">Project Type</label>
                    <select
                      id="contact-type"
                      name="projectType"
                      value={projectType}
                      onChange={(e) => setProjectType(e.target.value)}
                    >
                      {PROJECT_TYPES.map((pt) => (
                        <option key={pt} value={pt}>
                          {pt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="space-field">
                  <label htmlFor="contact-budget">Estimated Budget (optional)</label>
                  <input
                    id="contact-budget"
                    name="budget"
                    type="text"
                    maxLength={80}
                    placeholder="e.g. Flexible, ₹50k–₹1.5L, or $2,000+"
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                  />
                </div>

                <div className="space-field">
                  <label htmlFor="contact-message">Project Brief / Message *</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    maxLength={2500}
                    placeholder="Tell me about your goals, timeline, reference websites, or project scope..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                  />
                </div>

                {statusError && (
                  <p
                    role="status"
                    aria-live="polite"
                    style={{
                      margin: 0,
                      padding: '10px 14px',
                      borderRadius: 6,
                      background: 'rgba(252, 61, 33, 0.14)',
                      border: '1px solid rgba(252, 61, 33, 0.45)',
                      color: '#ffb4a6',
                      fontSize: '0.9rem',
                    }}
                  >
                    {statusError}
                  </p>
                )}

                <button type="submit" className="btn btn-primary" disabled={submitting}>
                  <Send size={15} aria-hidden="true" />
                  {submitting ? 'Transmitting Signal...' : 'Transmit Mission Brief'}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
