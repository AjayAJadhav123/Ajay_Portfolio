import type { ReactNode } from 'react';
import { ambientAudio } from '../utils/ambientAudio';

/** Sharp angular geometric monogram SVG inspired by reference centered emblem */
export function MonogramAJ({ className = 'w-9 h-9' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="AJ Monogram"
    >
      {/* Sharp inverted angular frame + overlapping A & J strokes */}
      <path
        d="M8 12L32 56L56 12"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      <path
        d="M17 44L29 10L41 44"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      <path
        d="M21 32H37"
        stroke="currentColor"
        strokeWidth="3.2"
        strokeLinecap="square"
      />
      <path
        d="M36 14H48V37C48 44 43 48 36 48C33 48 30.5 47 28.5 45"
        stroke="currentColor"
        strokeWidth="3.4"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
    </svg>
  );
}

/** Official-style geometric LeetCode emblem SVG */
export function LeetCodeIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M16.102 17.93l-2.697 2.607c-.466.467-1.111.662-1.823.662s-1.357-.195-1.824-.662l-4.332-4.363c-.467-.467-.702-1.15-.702-1.863s.235-1.357.702-1.824l4.319-4.38c.467-.467 1.125-.645 1.837-.645s1.357.195 1.823.662l2.697 2.606c.514.515 1.365.497 1.9-.038.535-.536.553-1.387.039-1.901l-2.609-2.636a5.055 5.055 0 0 0-2.445-1.337l2.467-2.503c.516-.514.498-1.366-.037-1.901-.535-.535-1.387-.552-1.902-.038l-10.1 10.101c-.981.982-1.494 2.337-1.494 3.835 0 1.498.513 2.895 1.494 3.875l4.347 4.361c.981.979 2.337 1.452 3.834 1.452s2.853-.512 3.835-1.494l2.609-2.637c.514-.514.496-1.365-.039-1.9s-1.386-.553-1.899-.039zM20.811 13.01H10.666c-.702 0-1.27.604-1.27 1.346s.568 1.346 1.27 1.346h10.145c.701 0 1.27-.604 1.27-1.346s-.569-1.346-1.27-1.346z"
        fill="currentColor"
      />
    </svg>
  );
}

/** Official WhatsApp logo icon SVG */
export function WhatsAppIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12.04 2C6.51 2 2.02 6.49 2.02 12.02c0 1.77.46 3.49 1.34 5.01L2 22l5.09-1.33a9.97 9.97 0 0 0 4.95 1.31h.01c5.53 0 10.02-4.49 10.02-10.02C22.07 6.49 17.57 2 12.04 2zm5.82 14.17c-.25.7-1.44 1.33-2 1.41-.51.08-1.16.11-1.87-.12-.43-.14-.98-.32-1.69-.62-2.98-1.29-4.92-4.29-5.07-4.49-.15-.2-1.21-1.61-1.21-3.07 0-1.46.76-2.18 1.03-2.48.27-.3.59-.37.79-.37.2 0 .39 0 .56.01.18.01.42-.07.66.5.25.59.84 2.05.91 2.2.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.39-.44.52-.15.15-.3.31-.13.61.17.3.76 1.26 1.64 2.04 1.13 1.01 2.08 1.32 2.38 1.47.3.15.47.12.64-.08.18-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.73.82 2.03.97.3.15.5.22.57.34.07.12.07.7-.18 1.4z"
        fill="currentColor"
      />
    </svg>
  );
}

/** Reference signature flanking-line CTA:  — LABEL —  */
export function BracketButton({
  children,
  onClick,
  href,
  className = '',
  ariaLabel,
  target,
  rel,
}: {
  children: ReactNode;
  onClick?: () => void;
  href?: string;
  className?: string;
  ariaLabel?: string;
  target?: string;
  rel?: string;
}) {
  const handleEnter = () => ambientAudio.tick();

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={rel}
        aria-label={ariaLabel}
        onMouseEnter={handleEnter}
        onClick={onClick}
        className={`bracket-btn ${className}`}
      >
        <span className="bracket-btn-line" aria-hidden="true" />
        <span>{children}</span>
        <span className="bracket-btn-line" aria-hidden="true" />
      </a>
    );
  }

  return (
    <button
      type="button"
      aria-label={ariaLabel}
      onMouseEnter={handleEnter}
      onClick={onClick}
      className={`bracket-btn ${className}`}
    >
      <span className="bracket-btn-line" aria-hidden="true" />
      <span>{children}</span>
      <span className="bracket-btn-line" aria-hidden="true" />
    </button>
  );
}

/** Double-layered wobbly hand-drawn border framing photos & cards */
export function SketchFrame({
  src,
  alt,
  aspect = 'aspect-[4/3]',
  outerColor = '#E22B23',
  innerColor = '#ECE8DC',
  className = '',
  imgClassName = '',
  onClick,
  parallaxData,
  children,
}: {
  src?: string;
  alt?: string;
  aspect?: string;
  outerColor?: string;
  innerColor?: string;
  className?: string;
  imgClassName?: string;
  onClick?: () => void;
  parallaxData?: string;
  children?: ReactNode;
}) {
  return (
    <div
      className={`sketch-frame group ${onClick ? 'cursor-pointer' : ''} ${className}`}
      onClick={onClick}
      onMouseEnter={() => {
        if (onClick) ambientAudio.tick();
      }}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={
        onClick
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onClick();
              }
            }
          : undefined
      }
    >
      <div className={`sketch-frame-inner ${aspect} w-full`}>
        {src ? (
          <img
            src={src}
            alt={alt ?? ''}
            loading="lazy"
            data-parallax-img={parallaxData}
            className={`sketch-frame-img w-full h-full object-cover ${imgClassName}`}
          />
        ) : (
          children
        )}
      </div>

      {/* Organic hand-drawn double border SVG */}
      <svg
        viewBox="0 0 400 300"
        preserveAspectRatio="none"
        className="sketch-frame-border w-[calc(100%+12px)] h-[calc(100%+12px)]"
        aria-hidden="true"
      >
        <path
          d="M5 6 C 95 2, 210 9, 394 4 C 397 85, 392 215, 396 294 C 285 298, 120 291, 6 296 C 2 200, 8 100, 5 6 Z"
          fill="none"
          stroke={outerColor}
          strokeWidth="3.2"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M11 11 C 120 14, 260 6, 389 12 C 386 110, 393 200, 388 289 C 270 286, 130 293, 12 288 C 14 190, 9 95, 11 11 Z"
          fill="none"
          stroke={innerColor}
          strokeWidth="1.5"
          strokeDasharray="18 2 60 2"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  );
}

/** Organic torn-paper / ragged brush edge between tonal swatch bands */
export function TornEdge({
  topColor,
  bottomColor,
  flip = false,
  className = '',
}: {
  topColor: string;
  bottomColor: string;
  flip?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`relative w-full h-14 md:h-20 lg:h-24 -my-px overflow-hidden leading-none pointer-events-none select-none ${className}`}
      style={{ backgroundColor: topColor }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className={`block w-full h-full ${flip ? 'scale-x-[-1]' : ''}`}
      >
        <path
          d="M0,74 L28,62 L52,78 L86,58 L114,72 L149,54 L182,69 L215,50 L248,66 L284,48 L319,70 L356,55 L388,68 L426,44 L462,64 L498,52 L532,74 L568,49 L604,63 L641,42 L679,68 L718,56 L752,71 L790,46 L828,62 L866,48 L901,72 L939,52 L978,66 L1016,45 L1054,69 L1092,51 L1130,68 L1168,47 L1206,65 L1244,53 L1282,73 L1320,50 L1358,64 L1396,52 L1440,68 L1440,120 L0,120 Z"
          fill={bottomColor}
        />
        <path
          d="M0,84 L38,76 L72,88 L116,74 L162,85 L210,72 L258,86 L312,71 L368,87 L424,73 L482,84 L540,70 L598,86 L656,74 L714,89 L772,72 L830,85 L888,71 L946,87 L1004,74 L1062,86 L1120,73 L1178,88 L1236,75 L1294,85 L1352,72 L1440,82 L1440,120 L0,120 Z"
          fill={bottomColor}
          opacity="0.95"
        />
      </svg>
    </div>
  );
}

/** Splits text into masked word spans for GSAP scroll-reveal choreography */
export function SplitWords({
  text,
  className = '',
  wordClassName = '',
  trigger = 'scroll',
}: {
  text: string;
  className?: string;
  wordClassName?: string;
  trigger?: 'scroll' | 'hero';
}) {
  const words = text.split(' ');
  return (
    <span className={className} data-split-group={trigger}>
      {words.map((word, idx) => (
        <span key={`${word}-${idx}`} className="split-mask mr-[0.14em] last:mr-0">
          <span
            className={`split-inner ${wordClassName}`}
            data-split-item={trigger}
          >
            {word}
          </span>
        </span>
      ))}
    </span>
  );
}

/** Splits text into masked character spans for wave/stagger reveals */
export function SplitChars({
  text,
  className = '',
  charClassName = '',
  trigger = 'hero',
}: {
  text: string;
  className?: string;
  charClassName?: string;
  trigger?: 'hero' | 'scroll' | 'footer';
}) {
  return (
    <span className={className} aria-label={text}>
      {text.split('').map((char, idx) => (
        <span key={idx} className="split-mask" aria-hidden="true">
          <span
            className={`split-inner ${charClassName}`}
            data-split-char={trigger}
          >
            {char === ' ' ? '\u00A0' : char}
          </span>
        </span>
      ))}
    </span>
  );
}
