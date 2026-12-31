import { useEffect, useState } from 'react';
import { Lock, RotateCcw } from 'lucide-react';
import { ambientAudio } from '../utils/ambientAudio';

type SeatState = 'available' | 'locked' | 'booked';

const INITIAL_SEATS: Record<string, SeatState> = {
  A1: 'available', A2: 'available', A3: 'booked', A4: 'booked', A5: 'available', A6: 'available',
  B1: 'available', B2: 'locked', B3: 'available', B4: 'available', B5: 'booked', B6: 'available',
  C1: 'booked', C2: 'available', C3: 'available', C4: 'locked', C5: 'available', C6: 'available',
};

const ROWS = ['A', 'B', 'C'];
const COLS = ['1', '2', '3', '4', '5', '6'];

/** Interactive mini simulation demonstrating QuickShow's Socket.IO seat-locking logic */
export function SeatLockWidget() {
  const [seats, setSeats] = useState<Record<string, SeatState>>(INITIAL_SEATS);
  const [myLocked, setMyLocked] = useState<string[]>([]);
  const [secondsLeft, setSecondsLeft] = useState(30);
  const [eventLog, setEventLog] = useState('room:screen-4 ready · 0 race conditions');

  useEffect(() => {
    if (myLocked.length === 0) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setSeats((curr) => {
            const next = { ...curr };
            myLocked.forEach((id) => {
              if (next[id] === 'locked') next[id] = 'available';
            });
            return next;
          });
          setMyLocked([]);
          setEventLog('lock:expired → seats broadcast available');
          return 30;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [myLocked]);

  const toggleSeat = (id: string) => {
    ambientAudio.tick();
    const state = seats[id];
    if (state === 'booked') {
      setEventLog(`reject(${id}) · already confirmed`);
      return;
    }
    if (state === 'locked' && !myLocked.includes(id)) {
      setEventLog(`reject(${id}) · held by another socket`);
      return;
    }
    if (myLocked.includes(id)) {
      setSeats((curr) => ({ ...curr, [id]: 'available' }));
      setMyLocked((curr) => curr.filter((x) => x !== id));
      setEventLog(`emit(seat:unlock, "${id}")`);
    } else {
      setSeats((curr) => ({ ...curr, [id]: 'locked' }));
      setMyLocked((curr) => [...curr, id]);
      setSecondsLeft(30);
      setEventLog(`emit(seat:lock, "${id}") · TTL 30s`);
    }
  };

  const confirmBooking = () => {
    if (myLocked.length === 0) return;
    ambientAudio.tick();
    setSeats((curr) => {
      const next = { ...curr };
      myLocked.forEach((id) => {
        next[id] = 'booked';
      });
      return next;
    });
    setEventLog(`webhook:verified → booked [${myLocked.join(', ')}]`);
    setMyLocked([]);
    setSecondsLeft(30);
  };

  const reset = () => {
    ambientAudio.tick();
    setSeats(INITIAL_SEATS);
    setMyLocked([]);
    setSecondsLeft(30);
    setEventLog('room:screen-4 reset');
  };

  return (
    <div className="bg-[#111111] text-[#ECE8DC] p-4 md:p-5 border border-[#102E6A]/25">
      <div className="flex items-center justify-between gap-2 mb-3 pb-2 border-b border-[#ECE8DC]/15">
        <div className="flex items-center gap-2">
          <Lock className="w-3.5 h-3.5 text-[#E8EE26]" />
          <span className="type-mono text-[0.68rem] uppercase text-[#E8EE26]">
            Live Seat-Lock Sim
          </span>
        </div>
        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center gap-1 type-mono text-[0.65rem] text-[#ECE8DC]/60 hover:text-[#E8EE26] cursor-pointer"
        >
          <RotateCcw className="w-3 h-3" /> RESET
        </button>
      </div>

      {/* Screen curve */}
      <div className="w-full h-1 bg-[#2B5B9E] mb-1 rounded-full opacity-80" />
      <p className="type-mono text-[0.58rem] text-center tracking-[0.26em] text-[#ECE8DC]/45 mb-3">
        SCREEN 04
      </p>

      {/* Seat grid */}
      <div className="overflow-x-auto pb-1">
        <div className="grid gap-1.5 justify-center min-w-max mx-auto">
        {ROWS.map((row) => (
          <div key={row} className="flex items-center gap-1.5">
            <span className="type-mono text-[0.62rem] text-[#ECE8DC]/45 w-3">{row}</span>
            {COLS.map((col) => {
              const id = `${row}${col}`;
              const st = seats[id];
              const isMine = myLocked.includes(id);
              const bg =
                st === 'booked'
                  ? 'bg-[#E22B23] text-[#ECE8DC] opacity-60 cursor-not-allowed'
                  : isMine
                    ? 'bg-[#E8EE26] text-[#111111] font-bold'
                    : st === 'locked'
                      ? 'bg-[#2B5B9E] text-[#ECE8DC] opacity-85 cursor-not-allowed'
                      : 'bg-[#ECE8DC]/12 text-[#ECE8DC] hover:bg-[#ECE8DC]/30';
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => toggleSeat(id)}
                  className={`w-7 h-7 sm:w-8 sm:h-8 type-mono text-[0.6rem] sm:text-[0.62rem] transition-colors cursor-pointer ${bg}`}
                  title={`${id}: ${st}${isMine ? ' (held by you)' : ''}`}
                >
                  {id}
                </button>
              );
            })}
          </div>
        ))}
        </div>
      </div>

      {/* Legend + Action */}
      <div className="mt-4 pt-3 border-t border-[#ECE8DC]/15 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-3 type-mono text-[0.6rem] text-[#ECE8DC]/65">
          <span className="inline-flex items-center gap-1">
            <span className="w-2.5 h-2.5 bg-[#E8EE26] inline-block" /> Yours
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="w-2.5 h-2.5 bg-[#2B5B9E] inline-block" /> Held
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="w-2.5 h-2.5 bg-[#E22B23] inline-block" /> Booked
          </span>
        </div>

        <button
          type="button"
          disabled={myLocked.length === 0}
          onClick={confirmBooking}
          className="type-mono text-[0.65rem] uppercase px-2.5 py-1 bg-[#E8EE26] text-[#111111] disabled:opacity-35 disabled:cursor-not-allowed font-medium cursor-pointer"
        >
          {myLocked.length > 0 ? `Lock & Pay (${secondsLeft}s)` : 'Click a seat'}
        </button>
      </div>

      <p className="mt-2 type-mono text-[0.62rem] text-[#ECE8DC]/55 truncate" aria-live="polite">
        &gt; {eventLog}
      </p>
    </div>
  );
}
