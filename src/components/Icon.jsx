const paths = {
  eye: 'M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
  'eye-off': 'M3 3l18 18 M10 5.2c.7-.1 1.3-.2 2-.2 6.5 0 10 7 10 7a18 18 0 0 1-3 3.8 M6.5 6.5A19 19 0 0 0 2 12s3.5 7 10 7c2.1 0 4-.7 5.5-1.6 M10 10a3 3 0 0 0 4 4',
  home: 'm3 10 9-7 9 7 M5 9v12h5v-7h4v7h5V9',
  building: 'M3 21h18 M6 21V3h10v18 M16 9h4v12 M9 7h1 M12 7h1 M9 11h1 M12 11h1 M9 15h1 M12 15h1 M10 21v-3h2v3',
  external: 'M14 3h7v7 M21 3 10 14 M10 5H4v15h15v-6',
  logout: 'M10 3H4v18h6 M9 12h12 M16 7l5 5-5 5',
  login: 'M14 3h6v18h-6 M3 12h13 M11 7l5 5-5 5',
  arrow: 'M3 12h17 M14 6l6 6-6 6',
  'shield-plus': 'm12 2 8 3v6c0 5-4.2 8.5-8 11-3.8-2.5-8-6-8-11V5z M12 8v7 M8.5 11.5h7',
  'check-circle': 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0z M7.5 12l3 3 6-6',
  previous: 'm14.5 5-7 7 7 7',
  next: 'm9.5 5 7 7-7 7',
  camera: 'M3 7h4l2-3h6l2 3h4v13H3z M16 13a4 4 0 1 1-8 0 4 4 0 0 1 8 0',
  engineering: 'M2 16h20v3H2z M4 16v-2a8 8 0 0 1 5-7.4 M15 6.6a8 8 0 0 1 5 7.4v2 M10 11V4h4v7',
  checklist: 'M9 4H5v17h14V4h-4 M9 2h6v4H9z M7.5 11l1 1 2-2.5 M12.5 11h4 M7.5 16l1 1 2-2.5 M12.5 16h4',
  shield: 'm12 2 8 3v6c0 5-4.2 8.5-8 11-3.8-2.5-8-6-8-11V5z M8 11.5l2.7 2.7L16 9',
  support: 'M4 13v-2a8 8 0 0 1 16 0v6a4 4 0 0 1-4 4h-4 M4 11h3v6H4a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1z M20 11h-3v6h3a1 1 0 0 0 1-1v-4a1 1 0 0 0-1-1z',
  groups: 'M15.5 8a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0 M5.5 20v-2a6.5 6.5 0 0 1 13 0v2 M4 6a3 3 0 0 1 0 6 M20 6a3 3 0 0 0 0 6 M1 19v-2a4 4 0 0 1 3-4 M23 19v-2a4 4 0 0 0-3-4',
  calendar: 'M3 5h18v16H3z M7 2v6 M17 2v6 M3 10h18 M8 15l2.5 2.5L16 12',
  quote: 'M5 2h9l5 5v15H5z M14 2v6h5 M14 12h-3a1.5 1.5 0 0 0 0 3h2a1.5 1.5 0 0 1 0 3h-3 M12 10v2 M12 18v2',
  mail: 'M2 4.5h20v15H2z m0 1 10 7.5 10-7.5',
  pin: 'M12 21s-7-5.6-7-11a7 7 0 1 1 14 0c0 5.4-7 11-7 11z M12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
  layers: 'm12 3 9 4.5-9 4.5-9-4.5L12 3z M3 12l9 4.5 9-4.5 M3 16.5l9 4.5 9-4.5',
  briefcase: 'M4 7h16a1 1 0 0 1 1 1v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a1 1 0 0 1 1-1z M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2 M3 12h18',
  wind: 'M3 8h11a3 3 0 1 0-3-3 M3 12h15a3 3 0 1 1-3 3 M3 16h7a3 3 0 1 1-3 3',
  droplet: 'M12 2.5s7 7.2 7 12a7 7 0 0 1-14 0c0-4.8 7-12 7-12z',
  bolt: 'M13 2 4 14h7l-1 8 9-12h-7l1-8z',
  grid: 'M3 3h8v8H3z M13 3h8v8h-8z M3 13h8v8H3z M13 13h8v8h-8z',
  wrench: 'M14.7 6.3a4.5 4.5 0 0 0-5.9 5.9L3 18l3 3 5.8-5.8a4.5 4.5 0 0 0 5.9-5.9l-2.6 2.6-2.4-.6-.6-2.4 2.6-2.6z',
}

export default function Icon({ name, className }) {
  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d={paths[name]} />
    </svg>
  )
}
