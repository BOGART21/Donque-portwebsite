/**
 * Full Bikini Bottom underwater atmosphere:
 * - Scenic Bikini Bottom Conch Street & Pineapple House full-screen background
 * - Calibrated ocean depth scrim for crisp text readability
 * - Sunlit ocean surface caustics
 * - Gently bobbing pink Bikini Bottom jellyfish
 * - Floating translucent bubbles distributed across the ocean depth
 */
const ambientBubbles = [
  { left: '4%', size: 11, delay: '0s', duration: '13s' },
  { left: '11%', size: 7, delay: '2.4s', duration: '11s' },
  { left: '19%', size: 14, delay: '4.8s', duration: '15s' },
  { left: '28%', size: 8, delay: '1.2s', duration: '12s' },
  { left: '37%', size: 12, delay: '6.1s', duration: '16s' },
  { left: '49%', size: 7, delay: '3.3s', duration: '11.5s' },
  { left: '58%', size: 15, delay: '0.8s', duration: '17s' },
  { left: '68%', size: 9, delay: '5.1s', duration: '13.5s' },
  { left: '77%', size: 12, delay: '2.0s', duration: '14.5s' },
  { left: '86%', size: 8, delay: '4.2s', duration: '12.5s' },
  { left: '93%', size: 13, delay: '6.8s', duration: '15.5s' },
  { left: '97%', size: 6, delay: '1.5s', duration: '10.5s' },
];

export function OceanBackdrop() {
  return (
    <div className="ocean-backdrop" aria-hidden="true">
      {/* Full Bikini Bottom Conch Street & Pineapple House Background */}
      <div className="bikini-bg-photo" />
      <div className="bikini-bg-scrim" />

      {/* Underwater sunlit caustics from ocean surface */}
      <div className="ocean-caustics" />

      {/* Drifting Bikini Bottom Pink & Lavender Jellyfish */}
      <svg className="bikini-jellyfish jelly-1" viewBox="0 0 64 78" fill="none">
        <path
          d="M12 30 C12 14, 52 14, 52 30 C52 35, 44 37, 32 37 C20 37, 12 35, 12 30 Z"
          fill="rgba(244, 114, 182, 0.36)"
          stroke="rgba(244, 114, 182, 0.78)"
          strokeWidth="2"
        />
        <circle cx="24" cy="24" r="3" fill="rgba(251, 207, 232, 0.7)" />
        <circle cx="38" cy="21" r="4" fill="rgba(251, 207, 232, 0.6)" />
        <path d="M20 37 Q17 52 21 68" stroke="rgba(244, 114, 182, 0.68)" strokeWidth="2" strokeLinecap="round" />
        <path d="M32 37 Q35 54 31 72" stroke="rgba(244, 114, 182, 0.68)" strokeWidth="2" strokeLinecap="round" />
        <path d="M44 37 Q47 52 43 68" stroke="rgba(244, 114, 182, 0.68)" strokeWidth="2" strokeLinecap="round" />
      </svg>

      <svg className="bikini-jellyfish jelly-2" viewBox="0 0 64 78" fill="none">
        <path
          d="M12 30 C12 14, 52 14, 52 30 C52 35, 44 37, 32 37 C20 37, 12 35, 12 30 Z"
          fill="rgba(192, 132, 252, 0.32)"
          stroke="rgba(216, 180, 254, 0.75)"
          strokeWidth="2"
        />
        <circle cx="26" cy="23" r="3.2" fill="rgba(243, 232, 255, 0.65)" />
        <path d="M22 37 Q19 52 23 66" stroke="rgba(216, 180, 254, 0.65)" strokeWidth="2" strokeLinecap="round" />
        <path d="M33 37 Q36 53 32 69" stroke="rgba(216, 180, 254, 0.65)" strokeWidth="2" strokeLinecap="round" />
        <path d="M43 37 Q46 52 42 66" stroke="rgba(216, 180, 254, 0.65)" strokeWidth="2" strokeLinecap="round" />
      </svg>

      {/* Rising translucent ocean bubbles */}
      {ambientBubbles.map((b, i) => (
        <span
          key={i}
          className="ambient-bubble"
          style={{
            left: b.left,
            width: `${b.size}px`,
            height: `${b.size}px`,
            animationDelay: b.delay,
            animationDuration: b.duration,
          }}
        />
      ))}
    </div>
  );
}
