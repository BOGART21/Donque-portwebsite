interface SectionBubblesProps {
  variant?: 'left' | 'right' | 'both';
}

/**
 * Lightweight rising bubbles localized within individual sections so bubbles
 * appear naturally throughout the scrolling journey without blocking content.
 */
export function SectionBubbles({ variant = 'both' }: SectionBubblesProps) {
  const showLeft = variant === 'left' || variant === 'both';
  const showRight = variant === 'right' || variant === 'both';

  return (
    <div className="section-bubbles-layer" aria-hidden="true">
      {showLeft && (
        <>
          <span className="sec-bubble sb-1" />
          <span className="sec-bubble sb-2" />
        </>
      )}
      {showRight && (
        <>
          <span className="sec-bubble sb-3" />
          <span className="sec-bubble sb-4" />
        </>
      )}
    </div>
  );
}
