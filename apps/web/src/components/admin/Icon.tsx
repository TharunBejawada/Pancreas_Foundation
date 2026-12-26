const PATHS = {
  mail: "M4 6h16v12H4z M4 7l8 6 8-6",
  lock: "M6 11h12v9H6z M8.5 11V8a3.5 3.5 0 0 1 7 0v3",
  eye: "M2 12s3.5-6.5 10-6.5S22 12 22 12s-3.500 6.500-10 6.500S2 12 2 12z M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z",
  eyeOff: "M4 4l16 16 M10 5.8a9 9 0 0 1 2-.3c6.5 0 10 6.5 10 6.5a17 17 0 0 1-2.800 3.500 M6.500 7.200C3.600 9.100 2 12 2 12s3.5 6.5 10 6.5a10 10 0 0 0 4-.8",
  arrow: "M5 12h14 M13 6l6 6-6 6",
  back: "M19 12H5 M11 6l-6 6 6 6",
  check: "M5 12.500l4.500 4.500L19 7",
  shield: "M12 3l8 3v6c0 4.500-3.200 7.800-8 9-4.800-1.200-8-4.500-8-9V6z M8.500 12l2.500 2.500 4.500-4.500",
} as const;

export default function Icon({ name }: { name: keyof typeof PATHS }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d={PATHS[name]} />
    </svg>
  );
}
