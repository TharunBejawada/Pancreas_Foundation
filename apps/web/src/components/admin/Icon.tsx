const PATHS = {
  mail: "M4 6h16v12H4z M4 7l8 6 8-6",
  lock: "M6 11h12v9H6z M8.5 11V8a3.5 3.5 0 0 1 7 0v3",
  eye: "M2 12s3.5-6.5 10-6.5S22 12 22 12s-3.500 6.500-10 6.500S2 12 2 12z M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z",
  eyeOff: "M4 4l16 16 M10 5.8a9 9 0 0 1 2-.3c6.5 0 10 6.5 10 6.5a17 17 0 0 1-2.800 3.500 M6.500 7.200C3.600 9.100 2 12 2 12s3.5 6.5 10 6.5a10 10 0 0 0 4-.8",
  arrow: "M5 12h14 M13 6l6 6-6 6",
  back: "M19 12H5 M11 6l-6 6 6 6",
  check: "M5 12.500l4.500 4.500L19 7",
  shield: "M12 3l8 3v6c0 4.500-3.200 7.800-8 9-4.800-1.200-8-4.500-8-9V6z M8.500 12l2.500 2.500 4.500-4.500",
  home: "M4 11l8-7 8 7 M6 10v10h12V10 M10 20v-6h4v6",
  inbox: "M4 13l2-8h12l2 8v6H4z M4 13h5l1 3h4l1-3h5",
  users: "M9 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8z M2.500 20c.8-4 3.400-6 6.500-6s5.700 2 6.500 6 M16 5a3.500 3.500 0 0 1 0 7 M18 14.500c2 .8 3.200 2.700 3.600 5.500",
  external: "M14 4h6v6 M20 4l-9 9 M18 14v6H4V6h6",
  logout: "M10 4H5v16h5 M15 8l4 4-4 4 M19 12H9",
  menu: "M4 7h16 M4 12h16 M4 17h16",
  close: "M6 6l12 12 M18 6L6 18",
  search: "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14z M20 20l-4-4",
  phone: "M5 4h4l2 5-2.500 1.500a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2C10.600 20.500 3.500 13.400 3 6a2 2 0 0 1 2-2z",
  copy: "M9 9h11v11H9z M5 15H4V4h11v1",
  plus: "M12 5v14 M5 12h14",
  trend: "M3 17l6-6 4 4 8-8 M15 7h6v6",
  article: "M5 3h10l4 4v14H5z M14 3v5h5 M8 12h8 M8 16h8",
  heart: "M12 20S4 15 4 9a4 4 0 0 1 8-1.500A4 4 0 0 1 20 9c0 6-8 11-8 11z",
  pulse: "M3 12h4l2.5-7 5 14 2.5-7h4",
  image: "M4 5h16v14H4z M4 16l5-5 4 4 3-3 4 4 M9 8.500a1 1 0 1 0 0 2 1 1 0 0 0 0-2z",
  up: "M6 15l6-6 6 6",
  down: "M6 9l6 6 6-6",
} as const;

export type IconName = keyof typeof PATHS;

export default function Icon({ name }: { name: IconName }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d={PATHS[name]} />
    </svg>
  );
}
