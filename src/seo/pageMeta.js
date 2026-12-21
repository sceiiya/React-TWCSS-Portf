export const SITE_URL = 'https://sceiiya-mini-projects.vercel.app';
export const SITE_NAME = 'Sceiiya Studio';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.png`;

export const PAGE_META = {
  '/': {
    title: 'Meme Generator · Sceiiya Studio',
    description:
      'Create sharp memes in the browser with Sceiiya Studio. Pick instant templates, upload a custom image, style the typography, and export a CORS-safe PNG.',
    path: '/',
  },
  '/meme-generator': {
    title: 'Create Memes · Sceiiya Studio',
    description:
      'Open the Meme Generator to choose live templates, upload your own image, style top, middle, and bottom captions, then download, copy, or share a PNG.',
    path: '/meme-generator',
  },
  '/scoreboard': {
    title: 'Scoreboard · Sceiiya Studio',
    description:
      'Track player scores with the Sceiiya Studio React scoreboard mini project, including add, remove, and live totals.',
    path: '/scoreboard',
  },
  '/scoreboard2': {
    title: 'Scoreboard Context API · Sceiiya Studio',
    description:
      'Use the Context API scoreboard mini project from Sceiiya Studio to manage players and scores with shared React state.',
    path: '/scoreboard2',
  },
};

export const PUBLIC_ROUTES = Object.keys(PAGE_META);

export function normalizePath(pathname) {
  if (!pathname) return '/';
  const trimmed = pathname.replace(/\/+$/, '');
  return trimmed === '' ? '/' : trimmed;
}

export function getPageMeta(pathname) {
  const path = normalizePath(pathname);
  return (
    PAGE_META[path] || {
      title: 'Page not found · Sceiiya Studio',
      description:
        'This Sceiiya Studio page could not be found. Open the Meme Generator homepage to start creating.',
      path,
    }
  );
}

export function absoluteUrl(path) {
  if (!path || path === '/') return `${SITE_URL}/`;
  return `${SITE_URL}${path}`;
}
