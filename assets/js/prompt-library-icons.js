const paths={
  all:'<path d="M4 5h16M4 12h16M4 19h16"/><circle cx="8" cy="5" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="10" cy="19" r="1"/>',
  design:'<path d="M4 4h16v16H4zM8 8h8M8 12h5M8 16h8"/>',
  'vibe-coding':'<path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 5l-4 14"/>',
  video:'<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m10 9 5 3-5 3z"/>',
  business:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5h8v2M3 12h18M10 12v2h4v-2"/>',
  image:'<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="2"/><path d="m4 17 5-4 3 2 3-4 5 5"/>',
  marketing:'<path d="M4 14v-4l15-5v14L4 14ZM4 14l2 6h4l-2-5M19 9h2v6h-2"/>',
  web:'<path d="M3 5h18v14H3zM3 9h18M7 7h.01M10 7h.01M13 7h.01"/>',
  automation:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/>',
  learning:'<path d="M4 5.5A3.5 3.5 0 0 1 7.5 2H12v19H7.5A3.5 3.5 0 0 0 4 24zM20 5.5A3.5 3.5 0 0 0 16.5 2H12v19h4.5A3.5 3.5 0 0 1 20 24z"/>',
  data:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  education:'<path d="m2 9 10-6 10 6-10 6L2 9ZM6 12v5c4 3 8 3 12 0v-5M22 9v7"/>',
  productivity:'<path d="M8 6h12M8 12h12M8 18h12"/><path d="m3 6 1 1 2-2m-3 7 1 1 2-2m-3 7 1 1 2-2"/>',
  career:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  research:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5M8 10h5M10.5 8v5"/>',
  prompt:'<path d="M4 4h16v13H9l-5 4zM8 9h8M8 13h5"/>',
  layers:'<path d="m12 3 9 5-9 5-9-5 9-5ZM3 12l9 5 9-5M3 16l9 5 9-5"/>',
  search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',
  seo:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5M7.6 12.6l2.1-2.6 1.8 1.6 2.2-3.2"/>',
  filters:'<path d="M4 6h16M7 12h10M10 18h4"/>',
  copy:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/>',
  star:'<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9z"/>',
  book:'<path d="M4 5.5A3.5 3.5 0 0 1 7.5 2H20v19H7.5A3.5 3.5 0 0 0 4 24zM4 5.5V24"/>',
  reset:'<path d="M3 12a9 9 0 1 0 2.6-6.4L3 8"/><path d="M3 3v5h5"/>'
};

export function icon(name,className='pl-icon') {
  return `<svg class="${className}" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${paths[name]||paths.prompt}</svg>`;
}
