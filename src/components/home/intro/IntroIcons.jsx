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

export function NoteSingleIcon() {
  return (
    <SvgFrame>
      <ellipse cx="17.5" cy="34" rx="7" ry="5" transform="rotate(-20 17.5 34)" />
      <path d="M24.5 32V9" />
      <path d="M24.5 9c6 1.5 10 5.5 10.5 11-2.5-3.5-5.5-5.5-10.5-6.5" />
    </SvgFrame>
  );
}

export function NoteBeamedIcon() {
  return (
    <SvgFrame>
      <ellipse cx="13.5" cy="35" rx="6" ry="4.4" transform="rotate(-20 13.5 35)" />
      <ellipse cx="34" cy="31" rx="6" ry="4.4" transform="rotate(-20 34 31)" />
      <path d="M19.5 33.5V11M40 29.5V7M19.5 11l20.5-4M19.5 17l20.5-4" />
      <path className="intro-glyph-accent" d="M19.5 11l20.5-4" />
    </SvgFrame>
  );
}

export function TrebleClefIcon() {
  return (
    <SvgFrame>
      <path d="M28.5 7.5c-5.5 1-9 5-9 10 0 6.2 5.4 9.4 8.6 13.6 3.2 4.2 2.6 8.8-1.6 10.6-4.2 1.8-9.4-1-9.4-5.4 0-4.4 4.4-6.4 8.4-7.4 7-1.8 11.5-6 11.5-11.4" />
      <path d="M27.5 8.5c2.6 8.5 1.4 22.5-1.6 30.5-1.2 3.2-4.4 4.6-6.8 2.6" />
      <circle cx="25" cy="39" r="2.2" />
    </SvgFrame>
  );
}

export function StaffIcon() {
  return (
    <SvgFrame>
      <path d="M5 15c8-4 30 4 38 0M5 20c8-4 30 4 38 0M5 25c8-4 30 4 38 0M5 30c8-4 30 4 38 0M5 35c8-4 30 4 38 0" />
      <ellipse cx="17" cy="30" rx="4" ry="3" transform="rotate(-20 17 30)" />
      <path d="M21 29V12M21 12c4 1 6 3 7 6-2-1.6-4-2.4-7-2.8" />
      <path className="intro-glyph-accent" d="M21 29V12" />
    </SvgFrame>
  );
}

export function WaveformIcon() {
  return (
    <SvgFrame>
      <path d="M4 24h5l3-9 5 18 5-22 5 20 5-13 4 8h8" />
      <path className="intro-glyph-accent" d="M9 24h16" />
    </SvgFrame>
  );
}

export function EqualizerIcon() {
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

export function VinylIcon() {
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

export function PickIcon() {
  return (
    <SvgFrame>
      <path d="M24 5.5c8.8 0 14.5 5.8 14.5 12.8 0 9.6-9.4 18.6-14.5 24.2-5.1-5.6-14.5-14.6-14.5-24.2C9.5 11.3 15.2 5.5 24 5.5Z" />
      <path className="intro-glyph-accent" d="M18.5 20.5c3.4-2.8 7.6-2.8 11 0" />
      <circle cx="24" cy="27.5" r="1.7" />
    </SvgFrame>
  );
}

export function StringsIcon() {
  return (
    <SvgFrame>
      <path d="M11 5c2 13 2 25 0 38M18 5c1.2 13 1.2 25 0 38M25 5v38M32 5c-1.2 13-1.2 25 0 38M39 5c-2 13-2 25 0 38" />
      <path className="intro-glyph-accent" d="M8 13h32M10 37h28" />
    </SvgFrame>
  );
}
