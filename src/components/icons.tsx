const paths = {
  location: <><path d="M20 10c0 6-8 11-8 11s-8-5-8-11a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
  phone: <path d="M8 3H5a2 2 0 0 0-2 2c0 8.8 7.2 16 16 16a2 2 0 0 0 2-2v-3l-5-2-1.8 2.3A13 13 0 0 1 7.7 9.8L10 8z" />,
  whatsapp: <><path d="M20.4 3.6A9.4 9.4 0 0 0 5.6 15l-1.3 4.8 4.9-1.3A9.4 9.4 0 0 0 20.4 3.6Z" transform="translate(-.6 1.4)" /><path d="m9 8 1.1 2.3-.8.9c.7 1.6 1.8 2.7 3.4 3.3l.9-1 2.4 1.1c.2.9-.3 1.6-1.2 1.8-2.8.3-7.7-4-7.5-7.1.1-.7.8-1.4 1.7-1.3Z" fill="currentColor" stroke="none" /></>,
  youtube: <><rect x="2.5" y="5.5" width="19" height="13" rx="3" /><path d="m10 9 5 3-5 3z" /></>,
  instagram: <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17.4 6.7h.01" strokeWidth="2.4" /></>,
  book: <><path d="M12 5.5C9 3.5 6 3 3 4v14.5c3-1 6-.5 9 1.5 3-2 6-2.5 9-1.5V4c-3-1-6-.5-9 1.5Z" /><path d="M12 5.5V20M6 8c1-.1 2 .1 3 .5m6 0c1-.4 2-.6 3-.5" /></>,
  write: <><path d="M12 4H5a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7M9 12l-1 4 4-1L21 6l-3-3zM16 5l3 3" /></>,
  people: <><circle cx="9" cy="7" r="3" /><path d="M2.5 20v-3a4 4 0 0 1 4-4h5a4 4 0 0 1 4 4v3zM16 4.2a3 3 0 0 1 0 5.6M18 13a4 4 0 0 1 3.5 4v3" /></>,
  layers: <><path d="m12 3 9 5-9 5-9-5zM3 12l9 5 9-5M3 16l9 5 9-5" /></>,
  gavel: <><path d="m14 3 4 4-6 6-4-4zM7 8l6 6m0-12 6 6M11 11l7 7m-15 2h10m-8-3h6" /></>,
};

export function Icon({ name }: { name: keyof typeof paths }) {
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>;
}
