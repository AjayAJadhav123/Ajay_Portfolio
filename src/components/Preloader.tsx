import { useCallback, useEffect, useRef, useState } from 'react';
import { BracketButton, MonogramAJ } from './EditorialPrimitives';
import { ambientAudio } from '../utils/ambientAudio';

interface PreloaderProps {
  onEnter: () => void;
}

export function Preloader({ onEnter }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [ready, setReady] = useState(false);
  const [exiting, setExiting] = useState(false);
  const [hidden, setHidden] = useState(false);
  const enteredRef = useRef(false);

  const handleEnter = useCallback(() => {
    if (enteredRef.current) return;
    enteredRef.current = true;
    ambientAudio.tick();
    setExiting(true);
    onEnter();
    window.setTimeout(() => setHidden(true), 1100);
  }, [onEnter]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setProgress(100);
      setReady(true);
      setHidden(true);
      onEnter();
      return;
    }

    // Smooth counter incrementing toward 100% synced with fonts
    let current = 0;
    let target = 72;
    let rafId = 0;

    const tick = () => {
      current += (target - current) * 0.09 + 0.4;
      if (current >= 99.4 && target === 100) {
        setProgress(100);
        setReady(true);
        return;
      }
      setProgress(Math.min(99, Math.floor(current)));
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    const fontReady = document.fonts ? document.fonts.ready : Promise.resolve();
    const minDelay = new Promise((res) => setTimeout(res, 850));

    Promise.all([fontReady, minDelay]).then(() => {
      target = 100;
    });

    // Failsafe so a user is never stuck waiting for fonts/network
    const failsafe = window.setTimeout(() => {
      if (!enteredRef.current) {
        setProgress(100);
        setReady(true);
      }
    }, 4500);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(failsafe);
    };
  }, [onEnter]);

  // Allow instant entry by pressing Enter/Space/ArrowDown or scrolling the wheel once ready
  useEffect(() => {
    if (!ready || exiting) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowDown') {
        e.preventDefault();
        handleEnter();
      }
    };

    const onWheel = () => {
      handleEnter();
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('wheel', onWheel, { passive: true, once: true });
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('wheel', onWheel);
    };
  }, [ready, exiting, handleEnter]);

  if (hidden) return null;

  return (
    <div
      onClick={() => {
        if (ready) handleEnter();
      }}
      className={`preload-gate ${exiting ? 'is-exiting' : ''} ${
        ready ? 'cursor-pointer' : ''
      }`}
      role="dialog"
      aria-label="Portfolio Introduction"
      aria-modal="true"
    >
      {/* Background subtle grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #ECE8DC 1px, transparent 1px), linear-gradient(to bottom, #ECE8DC 1px, transparent 1px)',
          backgroundSize: '96px 96px',
        }}
      />

      {/* Giant cream monogram behind center */}
      <div className="relative flex flex-col items-center justify-center w-full max-w-[92vw] pointer-events-none">
        <div className="relative flex items-center justify-center">
          <MonogramAJ className="w-[58vw] max-w-[460px] h-auto text-[#ECE8DC] opacity-95 drop-shadow-[0_24px_60px_rgba(16,46,106,0.45)]" />

          {/* Centered editorial subtitle across emblem */}
          <div className="absolute inset-0 flex flex-col items-center justify-center select-none">
            <span className="type-accent text-[#E8EE26] text-2xl md:text-3xl tracking-wide drop-shadow-[0_4px_14px_rgba(16,46,106,0.95)]">
              Ajay Jadhav
            </span>
          </div>
        </div>

        <p className="mt-4 type-mono text-[#ECE8DC]/75 uppercase tracking-[0.22em] text-center">
          Full Stack · AI · Real-Time Systems
        </p>
      </div>

      {/* Bottom-center chartreuse CTA matching reference */}
      <div
        className="absolute bottom-10 md:bottom-14 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
        onClick={(e) => e.stopPropagation()}
      >
        {ready ? (
          <BracketButton
            onClick={handleEnter}
            className="text-[#E8EE26] text-sm md:text-[0.88rem] py-2 px-4"
            ariaLabel="Enter Portfolio"
          >
            ENTER
          </BracketButton>
        ) : (
          <div className="bracket-btn text-[#E8EE26]/90 pointer-events-none" aria-live="polite">
            <span className="bracket-btn-line opacity-60" />
            <span className="tabular-nums min-w-[3.4rem] text-center">{progress}%</span>
            <span className="bracket-btn-line opacity-60" />
          </div>
        )}
        <div className="w-40 h-[2px] bg-[#ECE8DC]/20 overflow-hidden">
          <div
            className="h-full bg-[#E8EE26] transition-all duration-150 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="type-mono text-[0.65rem] uppercase tracking-[0.18em] text-[#ECE8DC]/70">
          {ready ? 'Click, press Enter, or scroll' : 'Loading experience'}
        </p>
      </div>
    </div>
  );
}
