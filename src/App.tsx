import {
  ArrowDown,
  ArrowUpRight,
  Award,
  Check,
  Code2,
  Copy,
  Cpu,
  FileText,
  GraduationCap,
  HeartHandshake,
  Laptop,
  Layers,
  Mail,
  MapPin,
  Network,
  Phone,
  Send,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import { type FormEvent, lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { BikiniBottomCharacters } from './components/BikiniBottomCharacters';
import { CVModal } from './components/CVModal';
import { Navbar } from './components/Navbar';
import { OceanBackdrop } from './components/OceanBackdrop';
import { Preloader } from './components/Preloader';
import { SectionBubbles } from './components/SectionBubbles';
import { TiltCard } from './components/TiltCard';
import {
  achievementsData,
  educationList,
  profileData,
  skillsData,
  trainingsList,
  type TrainingItem,
} from './data/cvData';
import { useScrollReveal } from './hooks/useReveal';
import { triggerClickEffect } from './utils/clickEffects';

const HeroCanvas = lazy(() =>
  import('./components/HeroCanvas').then((mod) => ({ default: mod.HeroCanvas }))
);

type OceanTheme = 'ocean' | 'lagoon';
type TrainingFilter = 'All' | TrainingItem['category'];

const skillIcons = [Code2, Laptop, Network, Cpu, ShieldCheck, Layers, Users, HeartHandshake, Sparkles];

export function App() {
  const [theme, setTheme] = useState<OceanTheme>(() => {
    const saved = localStorage.getItem('bikini-bottom-theme');
    if (saved === 'ocean' || saved === 'lagoon') return saved;
    return 'ocean';
  });
  const [ready, setReady] = useState(false);
  const [cvModalOpen, setCvModalOpen] = useState(false);
  const [activeSkillTab, setActiveSkillTab] = useState<'technical' | 'personal'>('technical');
  const [trainingFilter, setTrainingFilter] = useState<TrainingFilter>('All');
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const [activeTrainingId, setActiveTrainingId] = useState<string | null>(null);

  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [formSubmitted, setFormSubmitted] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('bikini-bottom-theme', theme);
  }, [theme]);

  const handleLoaderComplete = useCallback(() => {
    setReady(true);
  }, []);

  const filteredTrainings =
    trainingFilter === 'All'
      ? trainingsList
      : trainingsList.filter((item) => item.category === trainingFilter);

  useScrollReveal([ready, activeSkillTab, trainingFilter]);

  const activeSkillGroup = skillsData.find((g) => g.id === activeSkillTab) ?? skillsData[0];

  const handleCopy = async (
    e: React.MouseEvent<HTMLButtonElement>,
    text: string,
    field: 'email' | 'phone'
  ) => {
    triggerClickEffect(e, 'bubbles');
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Clipboard API fallback ignored cleanly
    }
  };

  const handleContactSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${formState.name || 'Visitor'}`);
    const body = encodeURIComponent(
      `Name: ${formState.name}\nEmail: ${formState.email}\n\nMessage:\n${formState.message}`
    );
    window.location.href = `mailto:${profileData.email}?subject=${subject}&body=${body}`;
    setFormSubmitted(true);
    setFormState({ name: '', email: '', message: '' });
    window.setTimeout(() => setFormSubmitted(false), 5000);
  };

  return (
    <>
      <Preloader onComplete={handleLoaderComplete} />
      <OceanBackdrop />

      <Navbar
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === 'ocean' ? 'lagoon' : 'ocean'))}
        onOpenCV={() => setCvModalOpen(true)}
      />

      <main>
        {/* HERO SECTION */}
        <section id="overview" className="hero">
          <Suspense fallback={null}>
            <HeroCanvas theme={theme} />
          </Suspense>

          <div className="container hero-grid">
            <div>
              <div
                className="hero-badge"
                data-reveal={ready ? 'visible' : 'hidden'}
                style={{ transitionDelay: '60ms' }}
              >
                <span className="hero-badge-pulse" />
                <span>{profileData.role} · Northern Bukidnon State College</span>
              </div>

              <h1
                className="hero-title"
                data-reveal={ready ? 'visible' : 'hidden'}
                style={{ transitionDelay: '140ms' }}
              >
                {profileData.shortName.split(' ')[0]}{' '}
                <span className="serif-accent">P.</span>{' '}
                {profileData.shortName.split(' ')[1]}
              </h1>

              <p
                className="hero-subtitle"
                data-reveal={ready ? 'visible' : 'hidden'}
                style={{ transitionDelay: '220ms' }}
              >
                {profileData.summary}
              </p>

              <div
                className="hero-cta-row"
                data-reveal={ready ? 'visible' : 'hidden'}
                style={{ transitionDelay: '300ms' }}
              >
                <a
                  href="#about"
                  className="btn btn-primary"
                  onClick={(e) => triggerClickEffect(e, 'shockwave')}
                >
                  <span>Explore Profile</span>
                  <ArrowDown size={16} />
                </a>
                <button
                  type="button"
                  className="btn btn-gold"
                  onClick={(e) => {
                    triggerClickEffect(e, 'gold-bubbles');
                    setCvModalOpen(true);
                  }}
                >
                  <FileText size={16} />
                  <span>Interactive CV</span>
                </button>
                <a
                  href="#contact"
                  className="btn btn-outline"
                  onClick={(e) => triggerClickEffect(e, 'coral-pop')}
                >
                  <span>Get in Touch</span>
                  <ArrowUpRight size={16} />
                </a>
              </div>

              <div
                className="hero-meta-strip"
                data-reveal={ready ? 'visible' : 'hidden'}
                style={{ transitionDelay: '380ms' }}
              >
                <div>
                  <div className="hero-meta-label">Home Port</div>
                  <div className="hero-meta-val">Sumilao, Bukidnon</div>
                </div>
                <div>
                  <div className="hero-meta-label">Academic Honor</div>
                  <div className="hero-meta-val">Dean’s Lister</div>
                </div>
                <div>
                  <div className="hero-meta-label">Focus Areas</div>
                  <div className="hero-meta-val">Web, Networking & Security</div>
                </div>
              </div>
            </div>

            <div
              data-reveal={ready ? 'visible' : 'hidden'}
              style={{ transitionDelay: '260ms' }}
            >
              <div
                onClick={(e) => triggerClickEffect(e, 'gold-bubbles')}
                role="button"
                tabIndex={0}
                aria-label="Johnlloyd P. Donque portrait card"
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    triggerClickEffect(e, 'gold-bubbles');
                  }
                }}
              >
                <TiltCard className="portrait-card" maxTilt={5}>
                  <div className="portrait-frame">
                    <img
                      src={profileData.photoUrl}
                      alt={`${profileData.fullName} portrait`}
                      loading="eager"
                    />
                  </div>
                  <div className="portrait-footer">
                    <div>
                      <div className="portrait-name">{profileData.fullName}</div>
                      <div className="portrait-loc">Poblacion, Sumilao, Bukidnon</div>
                    </div>
                    <span className="portrait-tag">BSIT · 4th Yr</span>
                  </div>
                </TiltCard>
              </div>
            </div>
          </div>
        </section>

        {/* ABOUT & ACHIEVEMENTS SECTION */}
        <section id="about" className="section section-divider">
          <SectionBubbles variant="both" />
          <div className="container">
            <div data-reveal="hidden">
              <span className="eyebrow">Depth 12m · 01 / Profile & Honors</span>
              <h2 className="section-title">
                Grounded in fundamentals, driven by <em>curiosity.</em>
              </h2>
              <p className="section-lead">
                Personal background and academic distinctions from Northern Bukidnon State College.
              </p>
            </div>

            <div className="about-grid">
              <div
                className="card card--interactive"
                data-reveal="hidden"
                onClick={(e) => triggerClickEffect(e, 'aqua-ring')}
              >
                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.15rem',
                    margin: '0 0 12px',
                  }}
                >
                  Personal Background
                </h3>
                <p style={{ color: 'var(--ink-secondary)', margin: 0, fontSize: '0.96rem' }}>
                  Currently a fourth-year Information Technology student preparing for industry
                  readiness across software installation, web development, foundational networking,
                  and digital security awareness.
                </p>

                <div className="info-list">
                  <div>
                    <div className="info-item-label">Full Name</div>
                    <div className="info-item-value">{profileData.fullName}</div>
                  </div>
                  <div>
                    <div className="info-item-label">Date of Birth</div>
                    <div className="info-item-value">
                      {profileData.birthDate} ({profileData.age} yrs)
                    </div>
                  </div>
                  <div>
                    <div className="info-item-label">Address</div>
                    <div className="info-item-value">{profileData.address}</div>
                  </div>
                  <div>
                    <div className="info-item-label">Place of Birth</div>
                    <div className="info-item-value">{profileData.birthPlace}</div>
                  </div>
                  <div>
                    <div className="info-item-label">Nationality & Status</div>
                    <div className="info-item-value">
                      {profileData.nationality} · {profileData.civilStatus}
                    </div>
                  </div>
                  <div>
                    <div className="info-item-label">Religion</div>
                    <div className="info-item-value">{profileData.religion}</div>
                  </div>
                </div>
              </div>

              <TiltCard className="card" maxTilt={3.5}>
                <div data-reveal="hidden">
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '12px',
                    }}
                  >
                    <div>
                      <span
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.72rem',
                          textTransform: 'uppercase',
                          letterSpacing: '0.08em',
                          color: 'var(--accent-gold)',
                        }}
                      >
                        Academic Distinction
                      </span>
                      <h3
                        style={{
                          fontFamily: 'var(--font-display)',
                          fontSize: '1.25rem',
                          margin: '4px 0 4px',
                        }}
                      >
                        {achievementsData.title}
                      </h3>
                      <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--ink-secondary)' }}>
                        {achievementsData.institution}
                      </p>
                    </div>
                    <div className="skill-icon" style={{ marginBottom: 0, color: 'var(--accent-gold)' }}>
                      <Award size={20} />
                    </div>
                  </div>

                  <div className="deans-list-stack">
                    {achievementsData.semesters.map((sem) => (
                      <div
                        key={sem.academicYear}
                        className="deans-row"
                        onClick={(e) => triggerClickEffect(e, 'gold-bubbles')}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            triggerClickEffect(e, 'gold-bubbles');
                          }
                        }}
                      >
                        <span className="deans-term">{sem.term}</span>
                        <span className="deans-ay">{sem.academicYear}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </TiltCard>
            </div>
          </div>
        </section>

        {/* EDUCATION TIMELINE SECTION */}
        <section id="education" className="section section-divider">
          <SectionBubbles variant="right" />
          <div className="container">
            <div data-reveal="hidden">
              <span className="eyebrow">Depth 24m · 02 / Educational Background</span>
              <h2 className="section-title">
                Academic <em>Journey</em>
              </h2>
              <p className="section-lead">
                Continuous progression from foundational schooling in Sumilao to Information
                Technology studies in Manolo Fortich, Bukidnon.
              </p>
            </div>

            <div className="timeline">
              {educationList.map((edu, index) => (
                <div
                  key={edu.id}
                  className={`timeline-item ${index === 0 ? 'is-current' : ''}`}
                  data-reveal="hidden"
                  style={{ transitionDelay: `${index * 80}ms` }}
                >
                  <span className="timeline-dot" aria-hidden="true" />
                  <div
                    className="card card--interactive"
                    onClick={(e) => triggerClickEffect(e, index === 0 ? 'gold-bubbles' : 'aqua-ring')}
                  >
                    <div className="timeline-header">
                      <h3 className="timeline-degree">{edu.degree}</h3>
                      <span className="timeline-period">{edu.period}</span>
                    </div>
                    <p className="timeline-school">
                      <GraduationCap
                        size={15}
                        style={{ display: 'inline', verticalAlign: '-2px', marginRight: '6px' }}
                      />
                      {edu.institution}
                    </p>
                    <div className="timeline-location">
                      <MapPin size={13} />
                      <span>{edu.location}</span>
                      {edu.status && (
                        <span
                          style={{
                            marginLeft: '8px',
                            color: 'var(--accent-gold)',
                            fontWeight: 500,
                          }}
                        >
                          · {edu.status}
                        </span>
                      )}
                    </div>
                    {edu.highlight && (
                      <p
                        style={{
                          margin: '12px 0 0',
                          fontSize: '0.88rem',
                          color: 'var(--ink-secondary)',
                          paddingTop: '10px',
                          borderTop: '1px solid var(--border)',
                        }}
                      >
                        {edu.highlight}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SKILLS SECTION */}
        <section id="skills" className="section section-divider">
          <SectionBubbles variant="left" />
          <div className="container">
            <div data-reveal="hidden">
              <span className="eyebrow">Depth 36m · 03 / Capabilities</span>
              <h2 className="section-title">
                Skills & <em>Competencies</em>
              </h2>
              <p className="section-lead">{activeSkillGroup.subtitle}</p>

              <div className="skills-tabs" role="tablist" aria-label="Skill categories">
                {skillsData.map((group) => (
                  <button
                    key={group.id}
                    type="button"
                    role="tab"
                    aria-selected={activeSkillTab === group.id}
                    className={`tab-btn ${activeSkillTab === group.id ? 'is-active' : ''}`}
                    onClick={(e) => {
                      triggerClickEffect(e, 'bubbles');
                      setActiveSkillTab(group.id);
                    }}
                  >
                    {group.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="skills-grid">
              {activeSkillGroup.items.map((skill, idx) => {
                const Icon = skillIcons[idx % skillIcons.length];
                return (
                  <div
                    key={skill.name}
                    className="skill-card"
                    data-reveal="hidden"
                    style={{ transitionDelay: `${idx * 55}ms` }}
                    onClick={(e) => triggerClickEffect(e, 'aqua-ring')}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        triggerClickEffect(e, 'aqua-ring');
                      }
                    }}
                  >
                    <div className="skill-icon">
                      <Icon size={18} />
                    </div>
                    <h3 className="skill-name">{skill.name}</h3>
                    <p className="skill-detail">{skill.detail}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* CONFERENCES / TRAININGS / SEMINARS SECTION */}
        <section id="trainings" className="section section-divider">
          <SectionBubbles variant="both" />
          <div className="container">
            <div data-reveal="hidden">
              <span className="eyebrow">Depth 48m · 04 / Continuous Learning</span>
              <h2 className="section-title">
                Conferences, Trainings & <em>Seminars</em>
              </h2>
              <p className="section-lead">
                Workshops, tech competitions, and webinars attended to broaden technical and
                leadership perspective.
              </p>

              <div className="filter-row" role="group" aria-label="Filter seminars by category">
                {(
                  [
                    'All',
                    'Tech & Robotics',
                    'Cybersecurity & Networking',
                    'Leadership & Business',
                  ] as TrainingFilter[]
                ).map((category) => (
                  <button
                    key={category}
                    type="button"
                    className={`filter-pill ${trainingFilter === category ? 'is-active' : ''}`}
                    onClick={(e) => {
                      triggerClickEffect(e, 'coral-pop');
                      setTrainingFilter(category);
                    }}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>

            <div className="trainings-grid">
              {filteredTrainings.map((item, idx) => {
                const isSelected = activeTrainingId === item.id;
                return (
                  <div
                    key={item.id}
                    data-reveal="hidden"
                    style={{ transitionDelay: `${idx * 65}ms` }}
                    onClick={(e) => {
                      triggerClickEffect(e, 'bubbles');
                      setActiveTrainingId(isSelected ? null : item.id);
                    }}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        triggerClickEffect(e, 'bubbles');
                        setActiveTrainingId(isSelected ? null : item.id);
                      }
                    }}
                  >
                    <TiltCard
                      className={`card training-card ${isSelected ? 'is-selected' : ''}`}
                      maxTilt={3}
                    >
                      <div>
                        <div className="training-meta">
                          <span className="training-date">{item.date}</span>
                          <span className="training-cat">{item.category}</span>
                        </div>
                        <h3 className="training-title">{item.title}</h3>
                        <p className="training-org">
                          {item.organizer} · <em>{item.mode}</em>
                        </p>
                        <p className="training-desc">{item.description}</p>
                      </div>

                      {item.badge && (
                        <div className="training-badge">
                          <Award size={14} style={{ color: 'var(--accent-gold)' }} />
                          <span>{item.badge}</span>
                        </div>
                      )}
                    </TiltCard>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" className="section section-divider">
          <SectionBubbles variant="right" />
          <div className="container">
            <div data-reveal="hidden">
              <span className="eyebrow">Depth 60m · 05 / Get in Touch</span>
              <h2 className="section-title">
                Let’s connect & <em>collaborate.</em>
              </h2>
              <p className="section-lead">
                Open to internship opportunities, IT support roles, entry-level web projects, and
                collaborative learning.
              </p>
            </div>

            <div className="contact-grid">
              <div style={{ display: 'grid', gap: '14px', alignContent: 'start' }} data-reveal="hidden">
                <div className="contact-item">
                  <div className="contact-item-left">
                    <div className="contact-icon">
                      <Mail size={18} />
                    </div>
                    <div>
                      <div className="info-item-label">Email</div>
                      <a
                        href={`mailto:${profileData.email}`}
                        className="info-item-value interactive-link"
                        onClick={(e) => triggerClickEffect(e, 'aqua-ring')}
                      >
                        {profileData.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="icon-btn"
                    onClick={(e) => handleCopy(e, profileData.email, 'email')}
                    aria-label="Copy email address"
                    title="Copy email"
                  >
                    {copiedField === 'email' ? (
                      <>
                        <Check size={15} />
                        <span className="copy-float-badge">Copied!</span>
                      </>
                    ) : (
                      <Copy size={15} />
                    )}
                  </button>
                </div>

                <div className="contact-item">
                  <div className="contact-item-left">
                    <div className="contact-icon">
                      <Phone size={18} />
                    </div>
                    <div>
                      <div className="info-item-label">Mobile Number</div>
                      <a
                        href={`tel:${profileData.phone}`}
                        className="info-item-value interactive-link"
                        onClick={(e) => triggerClickEffect(e, 'aqua-ring')}
                      >
                        {profileData.phone}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="icon-btn"
                    onClick={(e) => handleCopy(e, profileData.phone, 'phone')}
                    aria-label="Copy phone number"
                    title="Copy phone number"
                  >
                    {copiedField === 'phone' ? (
                      <>
                        <Check size={15} />
                        <span className="copy-float-badge">Copied!</span>
                      </>
                    ) : (
                      <Copy size={15} />
                    )}
                  </button>
                </div>

                <div className="contact-item">
                  <div className="contact-item-left">
                    <div className="contact-icon">
                      <MapPin size={18} />
                    </div>
                    <div>
                      <div className="info-item-label">Location</div>
                      <div className="info-item-value">{profileData.address}</div>
                    </div>
                  </div>
                </div>
              </div>

              <form className="card form-grid" onSubmit={handleContactSubmit} data-reveal="hidden">
                <div className="form-field">
                  <label htmlFor="contact-name">Your Name</label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    placeholder="Jane Doe"
                    value={formState.name}
                    onChange={(e) => setFormState((s) => ({ ...s, name: e.target.value }))}
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="contact-email">Email Address</label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    placeholder="jane@example.com"
                    value={formState.email}
                    onChange={(e) => setFormState((s) => ({ ...s, email: e.target.value }))}
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="contact-message">Message</label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    placeholder="Write a brief note or opportunity details..."
                    value={formState.message}
                    onChange={(e) => setFormState((s) => ({ ...s, message: e.target.value }))}
                  />
                </div>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '12px',
                    flexWrap: 'wrap',
                  }}
                >
                  <button
                    type="submit"
                    className="btn btn-primary"
                    onClick={(e) => triggerClickEffect(e, 'shockwave')}
                  >
                    <Send size={15} />
                    <span>Send via Email</span>
                  </button>
                  {formSubmitted && (
                    <span style={{ fontSize: '0.86rem', color: 'var(--accent)', fontWeight: 500 }}>
                      Email draft opened — thank you for reaching out!
                    </span>
                  )}
                </div>
              </form>
            </div>
          </div>
        </section>
      </main>

      <BikiniBottomCharacters />

      <footer className="footer">
        <div className="container footer-inner">
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <img
              src="/logo.png"
              alt="Johnlloyd logo"
              style={{ width: '24px', height: '24px', borderRadius: '6px', objectFit: 'cover' }}
            />
            <span>
              <strong style={{ color: 'var(--ink)' }}>{profileData.fullName}</strong> · BSIT Fourth
              Year · Northern Bukidnon State College
            </span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <button
              type="button"
              className="footer-action-btn"
              onClick={(e) => {
                triggerClickEffect(e, 'gold-bubbles');
                setCvModalOpen(true);
              }}
            >
              View CV
            </button>
            <a
              href="#overview"
              className="footer-action-btn"
              onClick={(e) => triggerClickEffect(e, 'bubbles')}
            >
              Back to top ↑
            </a>
          </div>
        </div>
      </footer>

      <CVModal isOpen={cvModalOpen} onClose={() => setCvModalOpen(false)} />
    </>
  );
}

export default App;
