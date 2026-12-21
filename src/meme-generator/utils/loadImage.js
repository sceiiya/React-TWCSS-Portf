const blobUrlCache = new Map();

function decodeImage(src) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.decoding = 'async';
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error('The image could not be decoded.'));
    image.src = src;
  });
}

async function blobFromResponse(response) {
  if (!response.ok) {
    throw new Error(`Image request failed (${response.status})`);
  }

  const blob = await response.blob();
  if (!blob.type.startsWith('image/') && blob.type !== 'application/octet-stream') {
    throw new Error('The loaded file is not an image.');
  }
  return blob;
}

async function fetchAsBlobUrl(src) {
  const cached = blobUrlCache.get(src);
  if (cached) return cached;

  const response = await fetch(src, { mode: 'cors', credentials: 'omit' });
  const blob = await blobFromResponse(response);
  const objectUrl = URL.createObjectURL(blob);
  blobUrlCache.set(src, objectUrl);
  return objectUrl;
}

async function fetchViaProxy(src) {
  const proxyUrl = `/api/meme-image?url=${encodeURIComponent(src)}`;
  const cached = blobUrlCache.get(proxyUrl);
  if (cached) return cached;

  const response = await fetch(proxyUrl);
  const blob = await blobFromResponse(response);
  const objectUrl = URL.createObjectURL(blob);
  blobUrlCache.set(proxyUrl, objectUrl);
  return objectUrl;
}

export function isLocalImageSource(src) {
  return (
    src.startsWith('blob:') ||
    src.startsWith('data:') ||
    src.startsWith('/') ||
    src.startsWith('./')
  );
}

export async function resolveCanvasSafeUrl(src) {
  if (!src) {
    throw new Error('No image is selected.');
  }

  if (isLocalImageSource(src)) {
    return src;
  }

  try {
    return await fetchAsBlobUrl(src);
  } catch {
    return fetchViaProxy(src);
  }
}

export async function loadDrawableImage(src) {
  const canvasSafeUrl = await resolveCanvasSafeUrl(src);
  const image = await decodeImage(canvasSafeUrl);
  return { image, canvasSafeUrl };
}

export function readFileAsObjectUrl(file) {
  return URL.createObjectURL(file);
}

export function revokeObjectUrl(url) {
  if (url && url.startsWith('blob:')) {
    URL.revokeObjectURL(url);
  }
}
