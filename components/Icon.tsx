const P: Record<string, string> = {
  calendar: "M7 3v3M17 3v3M4 9h16M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm4 9 2 2 4-4",
  scooter: "M5 18a2 2 0 1 0 4 0 2 2 0 0 0-4 0Zm10 0a2 2 0 1 0 4 0 2 2 0 0 0-4 0ZM9 18h6l2-6h-5M14 7h3l2 5M3 12h6l1 3",
  steam: "M8 4c-1 1.2-1 2.4 0 3.6S9 10 8 11M12 3c-1 1.2-1 2.4 0 3.6S13 9 12 10M16 4c-1 1.2-1 2.4 0 3.6S17 10 16 11M3 20h15a3 3 0 0 0 3-3v-1H5a2 2 0 0 0-2 2v2Z",
  doorstep: "M4 21V8l8-5 8 5v13M9 21v-6h6v6M3 21h18",
  pin: "M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12Zm0-9a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z",
  clock: "M12 7v5l3 2M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z",
  bolt: "M13 2 4 14h7l-1 8 9-12h-7l1-8Z",
  route: "M6 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4Zm12-10a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM6 15V9a3 3 0 0 1 3-3h4M18 9v6a3 3 0 0 1-3 3h-4",
  bell: "M6 8a6 6 0 1 1 12 0c0 7 3 8 3 8H3s3-1 3-8m4 12h4",
  fold: "M4 7h16v10H4zM4 12h16M9 7v10",
  store: "M3 9l1.5-5h15L21 9M3 9v11h18V9M3 9h18M9 20v-6h6v6",
  phone: "M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Zm3 17h2",
  check: "M5 12.5 10 17l9-10",
  arrow: "M5 12h14m-5-5 5 5-5 5",
  plus: "M12 5v14M5 12h14",
  menu: "M4 7h16M4 12h16M4 17h16",
  close: "M6 6l12 12M18 6 6 18",
  whatsapp: "M4 20l1.3-4A8 8 0 1 1 8 18.7L4 20Zm5-11c0 3.5 2.5 6 6 6l1.2-1.6-2.1-1-1 .9c-1-.5-1.9-1.4-2.4-2.4l.9-1-1-2.1L9 9Z",
  apple: "M16 3c0 1.6-1.3 3-3 3 0-1.6 1.3-3 3-3Zm3.5 13.5c-.8 1.9-2 4-3.6 4-1.4 0-1.8-.8-3.4-.8s-2.1.8-3.4.8c-1.7 0-3.6-3.3-4.2-6-.7-3.3.9-6.6 3.8-6.6 1.4 0 2.4.9 3.4.9s2.2-.9 3.6-.9c1.1 0 2.6.5 3.5 1.8-3.1 1.8-2.6 5.6.3 6.8Z",
  play: "M5 3.5v17a1 1 0 0 0 1.5.9l14-8.5a1 1 0 0 0 0-1.8l-14-8.5A1 1 0 0 0 5 3.5Z",
  user: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 9a7 7 0 0 1 14 0",
  chevron: "M6 9l6 6 6-6",
  wallet: "M4 7h15a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7Zm0 0 12-3v3m0 7h.01",
  receipt: "M6 3h12v18l-3-2-3 2-3-2-3 2V3Zm3 5h6m-6 4h6m-6 4h3",
  shirt: "M9 3 4 6l2 4 2-1v12h8V9l2 1 2-4-5-3a3 3 0 0 1-6 0Z",
  sparkle: "M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z",
};

export type IconName = keyof typeof P;

export function Icon({ name, size = 22, className }: { name: IconName; size?: number; className?: string }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.9}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={P[name]} />
    </svg>
  );
}
