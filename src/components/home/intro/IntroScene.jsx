import {
  EqualizerIcon,
  NoteBeamedIcon,
  NoteSingleIcon,
  PickIcon,
  StaffIcon,
  StringsIcon,
  TrebleClefIcon,
  VinylIcon,
  WaveformIcon,
} from './IntroIcons';

const ORBIT_ITEMS = [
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

const ORBITS = [1, 2, 3, 4].map((id) => ({
  id,
  items: ORBIT_ITEMS.filter((item) => item.orbit === id),
}));

const LOGO_LETTERS = [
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

export function IntroScene() {
  return (
    <div className="intro-stage">
      <div className="intro-backdrop" />
      <div className="intro-orbits">
        {ORBITS.map((orbit) => (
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
          {LOGO_LETTERS.map((letter, index) => (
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
