export const NAZZEL_FAVICON_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#18181b"/>
      <stop offset="100%" stop-color="#09090b"/>
    </linearGradient>
  </defs>
  <rect x="2" y="2" width="60" height="60" rx="16" fill="url(#bg)" stroke="#3f3f46" stroke-width="2"/>
  <path d="M32 16v22" stroke="#fafafa" stroke-width="4.5" stroke-linecap="round"/>
  <path d="M22 30l10 10 10-10" fill="none" stroke="#fafafa" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M18 47h28" stroke="#fafafa" stroke-width="4.5" stroke-linecap="round"/>
  <circle cx="48" cy="16" r="4" fill="#38bdf8"/>
</svg>`;

export const NAZZEL_WEB_MANIFEST = JSON.stringify(
  {
    name: 'Nazzel',
    short_name: 'Nazzel',
    description: 'Precision Media Downloader & Offline Studio',
    start_url: '/',
    display: 'standalone',
    background_color: '#09090b',
    theme_color: '#09090b',
    icons: [
      {
        src: '/favicon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
        purpose: 'any maskable',
      },
    ],
  },
  null,
  2,
);

export function getNazzelFaviconDataUri(): string {
  return `data:image/svg+xml;base64,${Buffer.from(NAZZEL_FAVICON_SVG, 'utf8').toString('base64')}`;
}
