import { useEffect, useState } from 'react';
import { triggerClickEffect } from '../utils/clickEffects';

type InteractionPhase = 'idle' | 'greet' | 'music';

/**
 * Animated Bikini Bottom characters (SpongeBob, Patrick, Squidward, Gary)
 * integrated into the open underwater margins and seabed without obstructing
 * text, buttons, or interactive cards.
 */
export function BikiniBottomCharacters() {
  const [phase, setPhase] = useState<InteractionPhase>('idle');
  const [activeBubble, setActiveBubble] = useState<{
    who: 'spongebob' | 'patrick' | 'squidward' | 'gary';
    text: string;
  } | null>(null);

  // Periodic playful interactions between characters
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let step = 0;
    const timer = window.setInterval(() => {
      step = (step + 1) % 3;
      if (step === 1) {
        setPhase('greet');
        setActiveBubble({ who: 'spongebob', text: 'Ahoy, Patrick!' });
        window.setTimeout(() => {
          setActiveBubble({ who: 'patrick', text: 'Hi buddy!' });
        }, 1200);
        window.setTimeout(() => {
          setActiveBubble(null);
          setPhase('idle');
        }, 3200);
      } else if (step === 2) {
        setPhase('music');
        setActiveBubble({ who: 'gary', text: 'Meow~' });
        window.setTimeout(() => {
          setActiveBubble({ who: 'squidward', text: '♪ ♫' });
        }, 1100);
        window.setTimeout(() => {
          setActiveBubble(null);
          setPhase('idle');
        }, 3200);
      }
    }, 8500);

    return () => window.clearInterval(timer);
  }, []);

  const triggerCharacterReaction = (
    e: React.MouseEvent<HTMLButtonElement>,
    who: 'spongebob' | 'patrick' | 'squidward' | 'gary',
    text: string,
    fx: 'gold-bubbles' | 'coral-pop' | 'aqua-ring' | 'bubbles',
    nextPhase: InteractionPhase
  ) => {
    triggerClickEffect(e, fx);
    setPhase(nextPhase);
    setActiveBubble({ who, text });
    window.setTimeout(() => {
      setActiveBubble((curr) => (curr?.who === who ? null : curr));
      setPhase('idle');
    }, 2200);
  };

  return (
    <div className="bb-cast-layer" aria-hidden="true">
      {/* SPONGEBOB — Left upper-mid ocean margin, waving & bouncing */}
      <button
        type="button"
        tabIndex={-1}
        className={`bb-char bb-spongebob ${phase === 'greet' ? 'is-interacting' : ''}`}
        onClick={(e) =>
          triggerCharacterReaction(e, 'spongebob', 'I’m ready!', 'gold-bubbles', 'greet')
        }
        title="SpongeBob"
      >
        {activeBubble?.who === 'spongebob' && (
          <span className="bb-speech bb-speech--gold">{activeBubble.text}</span>
        )}
        <svg viewBox="0 0 110 128" className="bb-svg" fill="none">
          {/* Waving Left Arm */}
          <g className="bb-arm-wave-left">
            <path
              d="M22 66 C10 56, 6 44, 12 32"
              stroke="#FDE047"
              strokeWidth="6"
              strokeLinecap="round"
            />
            <circle cx="12" cy="30" r="5" fill="#FDE047" />
          </g>
          {/* Right Arm */}
          <g className="bb-arm-bob-right">
            <path
              d="M88 68 C97 74, 100 84, 94 92"
              stroke="#FDE047"
              strokeWidth="6"
              strokeLinecap="round"
            />
            <circle cx="94" cy="94" r="5" fill="#FDE047" />
          </g>
          {/* Legs */}
          <path d="M42 102 L42 119" stroke="#FDE047" strokeWidth="5" strokeLinecap="round" />
          <path d="M68 102 L68 119" stroke="#FDE047" strokeWidth="5" strokeLinecap="round" />
          <ellipse cx="39" cy="121" rx="8" ry="4" fill="#1E293B" />
          <ellipse cx="71" cy="121" rx="8" ry="4" fill="#1E293B" />

          {/* Sponge Body */}
          <rect
            x="22"
            y="14"
            width="66"
            height="68"
            rx="14"
            fill="#FACC15"
            stroke="#CA8A04"
            strokeWidth="2.5"
          />
          {/* Sponge Pores */}
          <circle cx="32" cy="24" r="3.2" fill="#D97706" opacity="0.55" />
          <circle cx="77" cy="26" r="3.8" fill="#D97706" opacity="0.55" />
          <circle cx="31" cy="64" r="3" fill="#D97706" opacity="0.55" />
          <circle cx="78" cy="59" r="2.8" fill="#D97706" opacity="0.55" />

          {/* White Shirt & Brown Square Pants */}
          <rect x="22" y="74" width="66" height="14" fill="#F8FAFC" stroke="#CA8A04" strokeWidth="2" />
          <rect
            x="22"
            y="86"
            width="66"
            height="17"
            rx="4"
            fill="#78350F"
            stroke="#451A03"
            strokeWidth="2"
          />
          {/* Belt dashes */}
          <rect x="27" y="89" width="10" height="3" rx="1" fill="#1E293B" />
          <rect x="49" y="89" width="12" height="3" rx="1" fill="#1E293B" />
          <rect x="73" y="89" width="10" height="3" rx="1" fill="#1E293B" />
          {/* Red Tie */}
          <path d="M51 74 L59 74 L57 88 L55 92 L53 88 Z" fill="#EF4444" />

          {/* Eyes */}
          <circle cx="43" cy="40" r="10.5" fill="#FFFFFF" stroke="#1E293B" strokeWidth="1.8" />
          <circle cx="67" cy="40" r="10.5" fill="#FFFFFF" stroke="#1E293B" strokeWidth="1.8" />
          <circle cx="45" cy="40" r="5" fill="#38BDF8" />
          <circle cx="65" cy="40" r="5" fill="#38BDF8" />
          <circle cx="45" cy="40" r="2.5" fill="#0F172A" />
          <circle cx="65" cy="40" r="2.5" fill="#0F172A" />
          <circle cx="46.5" cy="38.5" r="1.2" fill="#FFFFFF" />
          <circle cx="66.5" cy="38.5" r="1.2" fill="#FFFFFF" />

          {/* Nose & Smile with Buck Teeth */}
          <path
            d="M55 44 C61 44, 62 51, 55 52"
            stroke="#CA8A04"
            strokeWidth="2.5"
            strokeLinecap="round"
            fill="#FACC15"
          />
          <path
            d="M38 56 Q55 68 72 56"
            stroke="#78350F"
            strokeWidth="2.4"
            strokeLinecap="round"
            fill="none"
          />
          <rect x="48" y="61" width="5" height="6" rx="1" fill="#FFFFFF" stroke="#78350F" strokeWidth="1" />
          <rect x="57" y="61" width="5" height="6" rx="1" fill="#FFFFFF" stroke="#78350F" strokeWidth="1" />
          {/* Rosy Cheeks */}
          <circle cx="34" cy="54" r="3.2" fill="#FB7185" opacity="0.55" />
          <circle cx="76" cy="54" r="3.2" fill="#FB7185" opacity="0.55" />
        </svg>
      </button>

      {/* PATRICK — Left lower-mid ocean margin, swimming & waving back */}
      <button
        type="button"
        tabIndex={-1}
        className={`bb-char bb-patrick ${phase === 'greet' ? 'is-interacting' : ''}`}
        onClick={(e) =>
          triggerCharacterReaction(e, 'patrick', 'Wooo!', 'coral-pop', 'greet')
        }
        title="Patrick Star"
      >
        {activeBubble?.who === 'patrick' && (
          <span className="bb-speech bb-speech--coral">{activeBubble.text}</span>
        )}
        <svg viewBox="0 0 112 132" className="bb-svg" fill="none">
          {/* Waving Right Arm */}
          <g className="bb-arm-wave-right">
            <path
              d="M80 62 C94 54, 102 44, 98 34 C95 28, 86 32, 76 48 Z"
              fill="#FB7185"
              stroke="#E11D48"
              strokeWidth="2.2"
            />
          </g>
          {/* Left Arm */}
          <path
            d="M32 62 C18 68, 12 78, 18 84 C23 88, 32 80, 36 70 Z"
            fill="#FB7185"
            stroke="#E11D48"
            strokeWidth="2.2"
          />

          {/* Starfish Head & Torso */}
          <path
            d="M56 10 C64 10, 68 30, 74 44 C82 62, 85 78, 82 92 L30 92 C27 78, 30 62, 38 44 C44 30, 48 10, 56 10 Z"
            fill="#FB7185"
            stroke="#E11D48"
            strokeWidth="2.4"
          />
          {/* Green Swim Trunks */}
          <path
            d="M30 88 L82 88 L85 110 L62 110 L56 102 L50 110 L27 110 Z"
            fill="#84CC16"
            stroke="#4D7C0F"
            strokeWidth="2.2"
          />
          {/* Purple Flowers on Trunks */}
          <circle cx="42" cy="99" r="4" fill="#9333EA" opacity="0.75" />
          <circle cx="71" cy="98" r="4.5" fill="#9333EA" opacity="0.75" />

          {/* Legs */}
          <path d="M40 110 L38 124" stroke="#FB7185" strokeWidth="9" strokeLinecap="round" />
          <path d="M72 110 L74 124" stroke="#FB7185" strokeWidth="9" strokeLinecap="round" />

          {/* Eyes & Friendly Grin */}
          <ellipse cx="48" cy="44" rx="5.5" ry="7.5" fill="#FFFFFF" stroke="#1E293B" strokeWidth="1.6" />
          <ellipse cx="64" cy="44" rx="5.5" ry="7.5" fill="#FFFFFF" stroke="#1E293B" strokeWidth="1.6" />
          <circle cx="49" cy="45" r="2.2" fill="#0F172A" />
          <circle cx="63" cy="45" r="2.2" fill="#0F172A" />
          <path d="M44 34 L51 36" stroke="#9F1239" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M68 34 L61 36" stroke="#9F1239" strokeWidth="2.2" strokeLinecap="round" />
          <path
            d="M44 58 Q56 67 68 58"
            stroke="#9F1239"
            strokeWidth="2.4"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      </button>

      {/* SQUIDWARD — Right upper-mid ocean margin, floating with clarinet */}
      <button
        type="button"
        tabIndex={-1}
        className={`bb-char bb-squidward ${phase === 'music' ? 'is-interacting' : ''}`}
        onClick={(e) =>
          triggerCharacterReaction(e, 'squidward', '♪ Bravo ♪', 'aqua-ring', 'music')
        }
        title="Squidward Tentacles"
      >
        {activeBubble?.who === 'squidward' && (
          <span className="bb-speech bb-speech--aqua">{activeBubble.text}</span>
        )}
        <svg viewBox="0 0 110 142" className="bb-svg" fill="none">
          {/* Gentle Swaying Tentacles */}
          <g className="bb-tentacles">
            <path d="M42 104 Q35 122 39 135" stroke="#5EEAD4" strokeWidth="6.5" strokeLinecap="round" />
            <path d="M51 105 Q49 124 52 136" stroke="#5EEAD4" strokeWidth="6.5" strokeLinecap="round" />
            <path d="M61 105 Q64 124 61 136" stroke="#5EEAD4" strokeWidth="6.5" strokeLinecap="round" />
            <path d="M70 104 Q77 122 73 135" stroke="#5EEAD4" strokeWidth="6.5" strokeLinecap="round" />
          </g>

          {/* Brown Polo Shirt */}
          <path
            d="M38 72 L72 72 L76 106 L34 106 Z"
            fill="#A16207"
            stroke="#713F12"
            strokeWidth="2.2"
          />
          <path d="M46 72 L55 82 L64 72" stroke="#713F12" strokeWidth="2" fill="none" />

          {/* Neck */}
          <rect x="49" y="56" width="12" height="18" fill="#5EEAD4" />

          {/* Bulbous Head */}
          <path
            d="M55 12 C75 12, 83 25, 77 42 C72 54, 68 62, 55 62 C42 62, 38 54, 33 42 C27 25, 35 12, 55 12 Z"
            fill="#5EEAD4"
            stroke="#0D9488"
            strokeWidth="2.2"
          />
          {/* Half-lidded Expressive Eyes */}
          <ellipse cx="47" cy="36" rx="6.5" ry="8" fill="#FEF9C3" stroke="#0F766E" strokeWidth="1.5" />
          <ellipse cx="63" cy="36" rx="6.5" ry="8" fill="#FEF9C3" stroke="#0F766E" strokeWidth="1.5" />
          <path d="M40 35 L54 35" stroke="#0D9488" strokeWidth="3.5" />
          <path d="M56 35 L70 35" stroke="#0D9488" strokeWidth="3.5" />
          <rect x="46" y="37" width="3" height="4" rx="1" fill="#7F1D1D" />
          <rect x="61" y="37" width="3" height="4" rx="1" fill="#7F1D1D" />

          {/* Signature Nose */}
          <path
            d="M55 38 C59 42, 62 54, 55 57 C48 54, 51 42, 55 38 Z"
            fill="#2DD4BF"
            stroke="#0F766E"
            strokeWidth="1.8"
          />
          {/* Calm Mouth */}
          <path d="M45 58 Q55 55 65 58" stroke="#0F766E" strokeWidth="2" strokeLinecap="round" />

          {/* Clarinet & Arms */}
          <g className="bb-clarinet">
            <path d="M36 78 L48 90" stroke="#5EEAD4" strokeWidth="5.5" strokeLinecap="round" />
            <path d="M74 78 L62 90" stroke="#5EEAD4" strokeWidth="5.5" strokeLinecap="round" />
            <line x1="55" y1="64" x2="43" y2="106" stroke="#1E293B" strokeWidth="4.2" strokeLinecap="round" />
            <circle cx="42" cy="108" r="4" fill="#CBD5E1" />
          </g>
        </svg>
      </button>

      {/* GARY — Gliding gently along the bottom-right seabed corner */}
      <button
        type="button"
        tabIndex={-1}
        className={`bb-char bb-gary ${phase === 'music' ? 'is-interacting' : ''}`}
        onClick={(e) =>
          triggerCharacterReaction(e, 'gary', 'Meow!', 'bubbles', 'music')
        }
        title="Gary the Snail"
      >
        {activeBubble?.who === 'gary' && (
          <span className="bb-speech bb-speech--aqua">{activeBubble.text}</span>
        )}
        <svg viewBox="0 0 116 88" className="bb-svg" fill="none">
          {/* Blue Snail Body */}
          <path
            d="M16 74 C24 76, 86 76, 98 70 C106 66, 102 52, 88 52 C74 52, 42 54, 24 62 C14 66, 12 72, 16 74 Z"
            fill="#38BDF8"
            stroke="#0284C7"
            strokeWidth="2.2"
          />
          {/* Pink & Peach Snail Shell */}
          <circle cx="48" cy="46" r="24" fill="#F9A8D4" stroke="#DB2777" strokeWidth="2.4" />
          <path
            d="M48 46 C48 39, 56 38, 57 45 C58 53, 47 56, 41 51 C34 45, 37 32, 48 30 C60 28, 67 39, 64 51"
            stroke="#BE185D"
            strokeWidth="2.5"
            strokeLinecap="round"
            fill="none"
          />
          {/* Shell dots */}
          <circle cx="34" cy="36" r="2.5" fill="#7E22CE" opacity="0.6" />
          <circle cx="62" cy="34" r="2.5" fill="#7E22CE" opacity="0.6" />

          {/* Wiggling Eye Stalks */}
          <g className="bb-gary-eyes">
            <path d="M84 53 L80 28" stroke="#38BDF8" strokeWidth="4.5" strokeLinecap="round" />
            <path d="M94 54 L97 29" stroke="#38BDF8" strokeWidth="4.5" strokeLinecap="round" />
            <circle cx="80" cy="24" r="8" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.8" />
            <circle cx="97" cy="25" r="8" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.8" />
            <circle cx="81" cy="24" r="3.4" fill="#EF4444" />
            <circle cx="96" cy="25" r="3.4" fill="#EF4444" />
            <circle cx="81" cy="24" r="1.6" fill="#0F172A" />
            <circle cx="96" cy="25" r="1.6" fill="#0F172A" />
          </g>
          {/* Cute Smile */}
          <path d="M86 62 Q92 65 98 61" stroke="#0369A1" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </button>
    </div>
  );
}
