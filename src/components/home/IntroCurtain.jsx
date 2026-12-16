import { useCallback, useEffect, useRef, useState } from 'react';

const ORBIT_MS = 2300;
const LOGO_MS = 1750;
const SPLIT_MS = 800;
const SKIP_MS = 180;

function SvgFrame({ children }) {
  return (
    <svg
      className="intro-svg"
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {children}
    </svg>
  );
}

function NoteSingleIcon() {
  return (
    <SvgFrame>
      <ellipse cx="17.5" cy="34" rx="7" ry="5" transform="rotate(-20 17.5 34)" />
      <path d="M24.5 32V9" />
      <path d="M24.5 9c6 1.5 10 5.5 10.5 11-2.5-3.5-5.5-5.5-10.5-6.5" />
    </SvgFrame>
  );
}

function NoteBeamedIcon() {
  return (
    <SvgFrame>
      <ellipse cx="13.5" cy="35" rx="6" ry="4.4" transform="rotate(-20 13.5 35)" />
      <ellipse cx="34" cy="31" rx="6" ry="4.4" transform="rotate(-20 34 31)" />
      <path d="M19.5 33.5V11M40 29.5V7M19.5 11l20.5-4M19.5 17l20.5-4" />
      <path className="intro-glyph-accent" d="M19.5 11l20.5-4" />
    </SvgFrame>
  );
}

function TrebleClefIcon() {
  return (
    <SvgFrame>
      <path d="M28.5 7.5c-5.5 1-9 5-9 10 0 6.2 5.4 9.4 8.6 13.6 3.2 4.2 2.6 8.8-1.6 10.6-4.2 1.8-9.4-1-9.4-5.4 0-4.4 4.4-6.4 8.4-7.4 7-1.8 11.5-6 11.5-11.4" />
      <path d="M27.5 8.5c2.6 8.5 1.4 22.5-1.6 30.5-1.2 3.2-4.4 4.6-6.8 2.6" />
      <circle cx="25" cy="39" r="2.2" />
    </SvgFrame>
  );
}

function StaffIcon() {
  return (
    <SvgFrame>
      <path d="M5 15c8-4 30 4 38 0M5 20c8-4 30 4 38 0M5 25c8-4 30 4 38 0M5 30c8-4 30 4 38 0M5 35c8-4 30 4 38 0" />
      <ellipse cx="17" cy="30" rx="4" ry="3" transform="rotate(-20 17 30)" />
      <path d="M21 29V12M21 12c4 1 6 3 7 6-2-1.6-4-2.4-7-2.8" />
      <path className="intro-glyph-accent" d="M21 29V12" />
    </SvgFrame>
  );
}

function WaveformIcon() {
  return (
    <SvgFrame>
      <path d="M4 24h5l3-9 5 18 5-22 5 20 5-13 4 8h8" />
      <path className="intro-glyph-accent" d="M9 24h16" />
    </SvgFrame>
  );
}

function EqualizerIcon() {
  return (
    <SvgFrame>
      <path d="M10 40V8M19 40V8M28 40V8M37 40V8" />
      <rect x="6.5" y="24" width="7" height="5" rx="1" />
      <rect x="15.5" y="14" width="7" height="5" rx="1" />
      <rect x="24.5" y="28" width="7" height="5" rx="1" />
      <rect x="33.5" y="19" width="7" height="5" rx="1" />
    </SvgFrame>
  );
}

function VinylIcon() {
  return (
    <SvgFrame>
      <circle cx="24" cy="24" r="18" />
      <circle cx="24" cy="24" r="13.5" />
      <circle cx="24" cy="24" r="9" />
      <circle cx="24" cy="24" r="2.6" />
      <path className="intro-glyph-accent" d="M24 6a18 18 0 0 1 15.6 9" />
    </SvgFrame>
  );
}

function PickIcon() {
  return (
    <SvgFrame>
      <path d="M24 5.5c8.8 0 14.5 5.8 14.5 12.8 0 9.6-9.4 18.6-14.5 24.2-5.1-5.6-14.5-14.6-14.5-24.2C9.5 11.3 15.2 5.5 24 5.5Z" />
      <path className="intro-glyph-accent" d="M18.5 20.5c3.4-2.8 7.6-2.8 11 0" />
      <circle cx="24" cy="27.5" r="1.7" />
    </SvgFrame>
  );
}

function StringsIcon() {
  return (
    <SvgFrame>
      <path d="M11 5c2 13 2 25 0 38M18 5c1.2 13 1.2 25 0 38M25 5v38M32 5c-1.2 13-1.2 25 0 38M39 5c-2 13-2 25 0 38" />
      <path className="intro-glyph-accent" d="M8 13h32M10 37h28" />
    </SvgFrame>
  );
}

const orbitItems = [
  { id: 'o1-note', orbit: 1, angle: -90, tone: 'ivory', Icon: NoteSingleIcon },
  { id: 'o1-pick', orbit: 1, angle: 0, tone: 'gold', Icon: PickIcon },
  { id: 'o1-vinyl', orbit: 1, angle: 90, tone: 'ivory', Icon: VinylIcon },
  { id: 'o1-beamed', orbit: 1, angle: 180, tone: 'gold', Icon: NoteBeamedIcon },
  { id: 'o2-clef', orbit: 2, angle: -60, tone: 'gold', Icon: TrebleClefIcon },
  { id: 'o2-eq', orbit: 2, angle: 30, tone: 'ivory', Icon: EqualizerIcon },
  { id: 'o2-wave', orbit: 2, angle: 120, tone: 'ivory', Icon: WaveformIcon },
  { id: 'o2-staff', orbit: 2, angle: 210, tone: 'gold', Icon: StaffIcon },
  { id: 'o3-strings', orbit: 3, angle: -90, tone: 'ivory', Icon: StringsIcon },
  { id: 'o3-note', orbit: 3, angle: 0, tone: 'gold', Icon: NoteSingleIcon },
  { id: 'o3-vinyl', orbit: 3, angle: 90, tone: 'gold', Icon: VinylIcon },
  { id: 'o3-pick', orbit: 3, angle: 180, tone: 'ivory', Icon: PickIcon },
  { id: 'o4-beamed', orbit: 4, angle: -60, tone: 'gold', Icon: NoteBeamedIcon },
  { id: 'o4-clef', orbit: 4, angle: 60, tone: 'ivory', Icon: TrebleClefIcon },
  { id: 'o4-wave', orbit: 4, angle: 180, tone: 'gold', Icon: WaveformIcon },
];

const orbits = [1, 2, 3, 4].map((id) => ({
  id,
  items: orbitItems.filter((item) => item.orbit === id),
}));

const logoLetters = [
  { char: 'N', accent: false },
  { char: '!', accent: true },
  { char: 'K', accent: false },
  { char: 'O', accent: false },
];

function orbitPoint(angleDeg) {
  const radians = (angleDeg * Math.PI) / 180;

  return {
    '--ox': `${(50 + 50 * Math.cos(radians)).toFixed(2)}%`,
    '--oy': `${(50 + 50 * Math.sin(radians)).toFixed(2)}%`,
  };
}

function IntroScene() {
  return (
    <div className="intro-stage">
      <div className="intro-backdrop" />
      <div className="intro-orbits">
        {orbits.map((orbit) => (
          <div className={`intro-orbit intro-orbit--${orbit.id}`} key={orbit.id}>
            {orbit.items.map((item, index) => {
              const Icon = item.Icon;

              return (
                <span
                  key={item.id}
                  className={`intro-item intro-item--${item.tone}`}
                  style={{
                    ...orbitPoint(item.angle),
                    '--glyph-delay': `${index * -1.3}s`,
                  }}
                >
                  <span className="intro-item-rotor">
                    <span className="intro-item-glyph">
                      <Icon />
                    </span>
                  </span>
                </span>
              );
            })}
          </div>
        ))}
      </div>

      <div className="intro-logo">
        <span className="intro-logo-ring" />
        <div className="intro-logo-word">
          {logoLetters.map((letter, index) => (
            <span className="intro-logo-mask" key={letter.char}>
              <span
                className={`intro-logo-letter${letter.accent ? ' is-accent' : ''}`}
                style={{ '--letter-index': index }}
              >
                {letter.char}
              </span>
            </span>
          ))}
          <span className="intro-logo-sheen" />
        </div>
        <span className="intro-logo-rule" />
        <span className="intro-logo-store">STORE</span>
        <span className="intro-logo-tag">MUSIC &amp; STUDIO · KYIV</span>
      </div>

      <div className="intro-vignette" />
      <div className="intro-grain" />
    </div>
  );
}

export function IntroCurtain({ onDone }) {
  const [phase, setPhase] = useState('orbit');
  const [isSkipping, setIsSkipping] = useState(false);
  const sceneRef = useRef(null);
  const finishedRef = useRef(false);

  const finish = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    onDone();
  }, [onDone]);

  useEffect(() => {
    const html = document.documentElement;
    const { body } = document;
    const previousHtmlOverflow = html.style.overflow;
    const previousBodyOverflow = body.style.overflow;
    html.style.overflow = 'hidden';
    body.style.overflow = 'hidden';

    return () => {
      html.style.overflow = previousHtmlOverflow;
      body.style.overflow = previousBodyOverflow;
    };
  }, []);

  useEffect(() => {
    if (phase === 'done') return undefined;

    if (isSkipping) {
      const skipTimer = window.setTimeout(() => {
        setPhase('done');
        finish();
      }, SKIP_MS);

      return () => window.clearTimeout(skipTimer);
    }

    const schedule = {
      orbit: [ORBIT_MS, 'logo'],
      logo: [LOGO_MS, 'split'],
      split: [SPLIT_MS, 'done'],
    };
    const [delay, nextPhase] = schedule[phase];
    const timer = window.setTimeout(() => {
      setPhase(nextPhase);
      if (nextPhase === 'done') finish();
    }, delay);

    return () => window.clearTimeout(timer);
  }, [phase, isSkipping, finish]);

  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene) return undefined;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return undefined;

    let frame = 0;
    let targetX = 0;
    let targetY = 0;

    const applyParallax = () => {
      frame = 0;
      scene.style.setProperty('--parallax-x', `${(targetX * 6).toFixed(2)}px`);
      scene.style.setProperty('--parallax-y', `${(targetY * 6).toFixed(2)}px`);
    };

    const handlePointerMove = (event) => {
      targetX = (event.clientX / window.innerWidth - 0.5) * 2;
      targetY = (event.clientY / window.innerHeight - 0.5) * 2;
      if (!frame) frame = window.requestAnimationFrame(applyParallax);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  const handleSkip = () => {
    if (isSkipping) return;
    setIsSkipping(true);
  };

  return (
    <div className={`intro-root intro-root--${phase}${isSkipping ? ' is-skipping' : ''}`}>
      <div className="intro" aria-hidden="true" ref={sceneRef}>
        <div className="intro-panel intro-panel--left">
          <IntroScene />
        </div>
        <div className="intro-panel intro-panel--right">
          <IntroScene />
        </div>
        <span className="intro-seam" />
      </div>
      <button type="button" className="intro-skip" onClick={handleSkip}>
        Пропустити інтро
      </button>
    </div>
  );
}
