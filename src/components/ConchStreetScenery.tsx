import { useState } from 'react';
import { triggerClickEffect } from '../utils/clickEffects';

/**
 * Recognizable Bikini Bottom Conch Street Scenery:
 * - Patrick's Rock House with yellow weather vane
 * - Squidward's Moai Head House
 * - SpongeBob's Iconic Pineapple House with swaying crown leaves & chimney bubbles
 * - Swaying kelp, coral fans, sandy ocean floor, and interactive click feedback
 */
export function ConchStreetScenery() {
  const [pineappleToast, setPineappleToast] = useState(false);

  const handlePineappleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    triggerClickEffect(e, 'gold-bubbles');
    setPineappleToast(true);
    window.setTimeout(() => setPineappleToast(false), 2600);
  };

  return (
    <section className="conch-street-wrap no-print" aria-label="Bikini Bottom Conch Street Scenery">
      <div className="container conch-street-inner">
        <div className="conch-scene-row">
          {/* PATRICK'S ROCK HOUSE */}
          <button
            type="button"
            className="conch-house conch-rock"
            onClick={(e) => triggerClickEffect(e, 'coral-pop')}
            title="Patrick's Rock"
            aria-label="Patrick's Rock House"
          >
            <svg viewBox="0 0 150 130" className="conch-svg" fill="none">
              {/* Weather Vane Antenna */}
              <line x1="75" y1="34" x2="75" y2="10" stroke="#FACC15" strokeWidth="3.5" strokeLinecap="round" />
              <line x1="60" y1="14" x2="90" y2="14" stroke="#FACC15" strokeWidth="3" strokeLinecap="round" />
              <circle cx="75" cy="14" r="3.5" fill="#FDE047" />
              {/* Rock Dome */}
              <path
                d="M16 116 C16 56, 40 32, 75 32 C110 32, 134 56, 134 116 Z"
                fill="#7C4D3B"
                stroke="#4A2C20"
                strokeWidth="3"
              />
              <path
                d="M36 90 Q54 78 72 86"
                stroke="#5C3628"
                strokeWidth="2.5"
                strokeLinecap="round"
                fill="none"
              />
              <ellipse cx="102" cy="78" rx="10" ry="6" fill="#5C3628" opacity="0.55" />
            </svg>
          </button>

          {/* SWAYING KELP & CORAL DECORATION */}
          <svg viewBox="0 0 70 110" className="conch-kelp" fill="none" aria-hidden="true">
            <path
              className="kelp-sway"
              d="M22 108 Q12 80 24 56 Q34 32 20 12"
              stroke="#10B981"
              strokeWidth="7"
              strokeLinecap="round"
            />
            <path
              className="kelp-sway-alt"
              d="M46 108 Q56 84 44 62 Q35 42 48 22"
              stroke="#14B8A6"
              strokeWidth="6"
              strokeLinecap="round"
            />
            <circle cx="34" cy="96" r="6" fill="#FB7185" opacity="0.8" />
          </svg>

          {/* SQUIDWARD'S MOAI HEAD HOUSE */}
          <button
            type="button"
            className="conch-house conch-moai"
            onClick={(e) => triggerClickEffect(e, 'aqua-ring')}
            title="Squidward's Easter Island House"
            aria-label="Squidward's Moai House"
          >
            <svg viewBox="0 0 140 190" className="conch-svg" fill="none">
              {/* Stone Head Body */}
              <path
                d="M28 176 L34 34 C34 22, 48 16, 70 16 C92 16, 106 22, 106 34 L112 176 Z"
                fill="#475E73"
                stroke="#293A4A"
                strokeWidth="3"
              />
              {/* Ears */}
              <rect x="20" y="64" width="12" height="36" rx="5" fill="#3B5063" stroke="#293A4A" strokeWidth="2.4" />
              <rect x="108" y="64" width="12" height="36" rx="5" fill="#3B5063" stroke="#293A4A" strokeWidth="2.4" />
              {/* Prominent Brow */}
              <rect x="35" y="46" width="70" height="14" rx="6" fill="#5D7891" stroke="#293A4A" strokeWidth="2.2" />
              {/* Porthole Windows as Eyes */}
              <circle cx="51" cy="74" r="10.5" fill="#0F293D" stroke="#94A3B8" strokeWidth="3" />
              <circle cx="51" cy="74" r="5" fill="#38BDF8" opacity="0.65" />
              <circle cx="89" cy="74" r="10.5" fill="#0F293D" stroke="#94A3B8" strokeWidth="3" />
              <circle cx="89" cy="74" r="5" fill="#38BDF8" opacity="0.65" />
              {/* Sculpted Nose */}
              <path
                d="M62 60 L78 60 L82 108 C82 114, 58 114, 58 108 Z"
                fill="#5D7891"
                stroke="#293A4A"
                strokeWidth="2.4"
              />
              {/* Wooden Arched Door */}
              <path
                d="M55 176 L55 138 C55 128, 85 128, 85 138 L85 176 Z"
                fill="#92400E"
                stroke="#451A03"
                strokeWidth="2.5"
              />
              <circle cx="78" cy="156" r="2.6" fill="#FACC15" />
            </svg>
          </button>

          {/* CORAL & STARFISH ACCENT */}
          <svg viewBox="0 0 70 95" className="conch-coral" fill="none" aria-hidden="true">
            <path
              d="M35 92 L35 50 M35 66 Q18 56 16 38 M35 58 Q52 48 54 30 M24 52 L20 30"
              stroke="#FB7185"
              strokeWidth="6"
              strokeLinecap="round"
            />
            <circle cx="54" cy="30" r="4" fill="#FDA4AF" />
            <circle cx="16" cy="38" r="4" fill="#FDA4AF" />
          </svg>

          {/* SPONGEBOB'S ICONIC PINEAPPLE HOUSE */}
          <button
            type="button"
            className="conch-house conch-pineapple"
            onClick={handlePineappleClick}
            title="SpongeBob's Pineapple House — Click me!"
            aria-label="SpongeBob's Iconic Pineapple House"
          >
            {pineappleToast && (
              <span className="pineapple-toast">
                124 Conch Street · Bikini Bottom!
              </span>
            )}
            <svg viewBox="0 0 180 230" className="conch-svg conch-svg--pineapple" fill="none">
              {/* Chimney Pipe + Rising Mini Bubbles */}
              <path
                d="M126 106 L146 106 L146 82 L138 82"
                stroke="#64748B"
                strokeWidth="8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle className="chimney-bubble cb1" cx="142" cy="70" r="4" fill="#A5F3FC" opacity="0.8" />
              <circle className="chimney-bubble cb2" cx="146" cy="56" r="5.5" fill="#67E8F9" opacity="0.7" />
              <circle className="chimney-bubble cb3" cx="139" cy="42" r="3.5" fill="#E0F2FE" opacity="0.75" />

              {/* Lush Green Pineapple Crown Leaves */}
              <g className="pineapple-crown">
                <path
                  d="M90 80 C72 52, 52 38, 36 42 C52 58, 66 72, 76 82 Z"
                  fill="#16A34A"
                  stroke="#14532D"
                  strokeWidth="2.4"
                />
                <path
                  d="M90 80 C108 52, 128 38, 144 42 C128 58, 114 72, 104 82 Z"
                  fill="#16A34A"
                  stroke="#14532D"
                  strokeWidth="2.4"
                />
                <path
                  d="M90 78 C78 44, 70 22, 58 14 C68 38, 76 58, 82 78 Z"
                  fill="#22C55E"
                  stroke="#14532D"
                  strokeWidth="2.4"
                />
                <path
                  d="M90 78 C102 44, 110 22, 122 14 C112 38, 104 58, 98 78 Z"
                  fill="#22C55E"
                  stroke="#14532D"
                  strokeWidth="2.4"
                />
                <path
                  d="M90 76 C84 42, 86 18, 90 6 C94 18, 96 42, 90 76 Z"
                  fill="#4ADE80"
                  stroke="#14532D"
                  strokeWidth="2.4"
                />
              </g>

              {/* Golden-Orange Pineapple Body */}
              <ellipse
                cx="90"
                cy="144"
                rx="54"
                ry="68"
                fill="#F59E0B"
                stroke="#B45309"
                strokeWidth="3.2"
              />
              {/* Pineapple Criss-Cross Diamond Lattice */}
              <g stroke="#B45309" strokeWidth="2" opacity="0.58">
                <path d="M52 104 L128 180" />
                <path d="M40 124 L112 198" />
                <path d="M72 86 L140 154" />
                <path d="M128 104 L52 180" />
                <path d="M140 124 L68 198" />
                <path d="M108 86 L40 154" />
              </g>

              {/* Porthole Windows */}
              <circle cx="63" cy="126" r="12" fill="#0F293D" stroke="#94A3B8" strokeWidth="3.5" />
              <circle cx="63" cy="126" r="6" fill="#38BDF8" opacity="0.72" />
              <circle cx="117" cy="148" r="11" fill="#0F293D" stroke="#94A3B8" strokeWidth="3.5" />
              <circle cx="117" cy="148" r="5.5" fill="#38BDF8" opacity="0.72" />

              {/* Iconic Blue Vault Door */}
              <path
                d="M72 211 L72 174 C72 158, 108 158, 108 174 L108 211 Z"
                fill="#64748B"
                stroke="#334155"
                strokeWidth="3"
              />
              <circle cx="90" cy="184" r="9" fill="#38BDF8" stroke="#1E293B" strokeWidth="2.5" />
              <circle cx="101" cy="195" r="2.8" fill="#FACC15" />
            </svg>
          </button>

          {/* RIGHT KELP & SEA STAR */}
          <svg viewBox="0 0 70 110" className="conch-kelp" fill="none" aria-hidden="true">
            <path
              className="kelp-sway-alt"
              d="M24 108 Q16 80 28 54 Q38 30 24 10"
              stroke="#22C55E"
              strokeWidth="6.5"
              strokeLinecap="round"
            />
            <path
              className="kelp-sway"
              d="M48 108 Q58 84 46 60 Q36 40 50 18"
              stroke="#06B6D4"
              strokeWidth="6"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>

      {/* Sandy Bikini Bottom Ocean Floor */}
      <div className="conch-sand-floor" aria-hidden="true" />
    </section>
  );
}
