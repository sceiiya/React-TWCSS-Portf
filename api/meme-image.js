const ALLOWED_HOSTS = new Set(['i.imgflip.com', 'imgflip.com']);

function isAllowedImageUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && ALLOWED_HOSTS.has(url.hostname);
  } catch {
    return false;
  }
}

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  const target = Array.isArray(req.query.url) ? req.query.url[0] : req.query.url;
  if (!isAllowedImageUrl(target)) {
    res.status(400).json({ error: 'Invalid image URL' });
    return;
  }

  try {
    const upstream = await fetch(target);
    if (!upstream.ok) {
      res.status(upstream.status).json({ error: 'Failed to fetch image' });
      return;
    }

    const contentType = upstream.headers.get('content-type') || 'image/jpeg';
    const buffer = Buffer.from(await upstream.arrayBuffer());
    res.setHeader('Content-Type', contentType);
    res.setHeader('Cache-Control', 'public, max-age=86400');
    res.status(200).send(buffer);
  } catch {
    res.status(502).json({ error: 'Image proxy failed' });
  }
}
