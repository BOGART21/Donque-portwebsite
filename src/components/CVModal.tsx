import { Printer, X } from 'lucide-react';
import { useEffect } from 'react';
import {
  achievementsData,
  educationList,
  profileData,
  skillsData,
  trainingsList,
} from '../data/cvData';
import { triggerClickEffect } from '../utils/clickEffects';

interface CVModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CVModal({ isOpen, onClose }: CVModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Curriculum Vitae"
      onClick={onClose}
    >
      <div className="modal-sheet" onClick={(e) => e.stopPropagation()}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '12px',
            paddingBottom: '18px',
            borderBottom: '1px solid var(--border)',
            marginBottom: '24px',
          }}
        >
          <div>
            <span className="eyebrow" style={{ marginBottom: '4px' }}>
              Curriculum Vitae
            </span>
            <h2 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: '1.35rem' }}>
              {profileData.fullName}
            </h2>
          </div>

          <div style={{ display: 'flex', gap: '8px' }} className="no-print">
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={(e) => {
                triggerClickEffect(e, 'shockwave');
                window.setTimeout(() => window.print(), 160);
              }}
            >
              <Printer size={15} />
              <span>Print / PDF</span>
            </button>
            <button
              type="button"
              className="icon-btn"
              onClick={(e) => {
                triggerClickEffect(e, 'coral-pop');
                onClose();
              }}
              aria-label="Close CV preview"
            >
              <X size={17} />
            </button>
          </div>
        </div>

        <div style={{ display: 'grid', gap: '24px', fontSize: '0.92rem' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '16px' }}>
            <div style={{ color: 'var(--ink-secondary)', lineHeight: 1.7 }}>
              <div>
                {profileData.gender}, {profileData.age} years old, born on {profileData.birthDate},{' '}
                {profileData.civilStatus}.
              </div>
              <div>{profileData.address}</div>
              <div>
                Born in {profileData.birthPlace}. {profileData.nationality}, {profileData.religion}.
              </div>
              <div style={{ marginTop: '6px', color: 'var(--ink)' }}>
                {profileData.phone} · {profileData.email}
              </div>
            </div>
            <img
              src={profileData.photoUrl}
              alt={profileData.fullName}
              style={{
                width: '92px',
                height: '108px',
                borderRadius: '12px',
                objectFit: 'cover',
                objectPosition: 'center 18%',
                border: '1px solid var(--border)',
              }}
            />
          </div>

          <div>
            <h3
              style={{
                fontSize: '0.82rem',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: 'var(--ink-muted)',
                marginBottom: '10px',
              }}
            >
              Educational Background
            </h3>
            <div style={{ display: 'grid', gap: '10px' }}>
              {educationList.map((edu) => (
                <div key={edu.id}>
                  <strong>{edu.degree}</strong>
                  <div style={{ color: 'var(--ink-secondary)' }}>
                    {edu.institution}, <em>{edu.location}</em> · {edu.period}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3
              style={{
                fontSize: '0.82rem',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: 'var(--ink-muted)',
                marginBottom: '10px',
              }}
            >
              Achievements
            </h3>
            <strong>{achievementsData.title}</strong> — {achievementsData.institution}
            <ul style={{ margin: '6px 0 0', paddingLeft: '18px', color: 'var(--ink-secondary)' }}>
              {achievementsData.semesters.map((s) => (
                <li key={s.academicYear}>
                  {s.term} ({s.academicYear})
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3
              style={{
                fontSize: '0.82rem',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: 'var(--ink-muted)',
                marginBottom: '10px',
              }}
            >
              Conferences / Trainings / Seminars Attended
            </h3>
            <div style={{ display: 'grid', gap: '10px' }}>
              {trainingsList.map((item) => (
                <div key={item.id}>
                  <strong>{item.title}</strong>
                  <div style={{ color: 'var(--ink-secondary)', fontSize: '0.88rem' }}>
                    {item.organizer}, <em>{item.mode}</em> · {item.date}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3
              style={{
                fontSize: '0.82rem',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: 'var(--ink-muted)',
                marginBottom: '10px',
              }}
            >
              Skills
            </h3>
            {skillsData.map((group) => (
              <div key={group.id} style={{ marginBottom: '8px', color: 'var(--ink-secondary)' }}>
                <strong style={{ color: 'var(--ink)' }}>{group.label}:</strong>{' '}
                {group.items.map((i) => i.name).join(', ')}.
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
