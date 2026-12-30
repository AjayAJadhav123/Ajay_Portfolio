import { useState } from 'react';
import { ambientAudio } from '../utils/ambientAudio';

/** Signature persistent bottom-right circular equalizer button matching reference */
export function PersistentAudioButton() {
  const [playing, setPlaying] = useState(false);

  const handleToggle = async () => {
    const next = await ambientAudio.toggle();
    setPlaying(next);
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-pressed={playing}
      aria-label={playing ? 'Mute ambient sound' : 'Play ambient sound'}
      title={playing ? 'Mute ambient sound' : 'Enable subtle ambient sound'}
      className={`fixed bottom-4 right-4 md:bottom-7 md:right-7 z-[104] w-10 h-10 md:w-14 md:h-14 rounded-full bg-[#102E6A] border border-[#ECE8DC]/25 shadow-[0_10px_30px_rgba(16,46,106,0.45)] flex items-center justify-center gap-[3px] md:gap-[3.5px] cursor-pointer transition-transform duration-300 hover:scale-110 active:scale-95 ${
        playing ? 'is-playing ring-2 ring-[#E8EE26]/80' : ''
      }`}
    >
      <span className="eq-bar" />
      <span className="eq-bar" />
      <span className="eq-bar" />
      <span className="eq-bar" />
    </button>
  );
}
