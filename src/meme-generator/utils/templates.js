import fallbackData from '../context/memesData';

const MEME_API_URL = 'https://api.imgflip.com/get_memes';

export const DEFAULT_TEMPLATE = {
  id: '61579',
  name: 'One Does Not Simply',
  url: 'https://i.imgflip.com/1bij.jpg',
  width: 568,
  height: 335,
  box_count: 2,
};

export function getFallbackTemplates() {
  return fallbackData?.data?.memes ?? [DEFAULT_TEMPLATE];
}

export async function fetchMemeTemplates(signal) {
  const response = await fetch(MEME_API_URL, { signal });
  if (!response.ok) {
    throw new Error(`Template request failed (${response.status})`);
  }

  const payload = await response.json();
  const memes = payload?.data?.memes;

  if (!payload?.success || !Array.isArray(memes) || memes.length === 0) {
    throw new Error('Meme API returned no templates');
  }

  return memes;
}

export function pickRandomTemplate(templates, currentUrl) {
  if (!templates.length) return null;
  if (templates.length === 1) return templates[0];

  let next = templates[Math.floor(Math.random() * templates.length)];
  let attempts = 0;
  while (next.url === currentUrl && attempts < 8) {
    next = templates[Math.floor(Math.random() * templates.length)];
    attempts += 1;
  }
  return next;
}
