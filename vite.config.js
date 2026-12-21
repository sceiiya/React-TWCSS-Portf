import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'

const ALLOWED_HOSTS = new Set(['i.imgflip.com', 'imgflip.com'])

function isAllowedImageUrl(value) {
  try {
    const url = new URL(value)
    return url.protocol === 'https:' && ALLOWED_HOSTS.has(url.hostname)
  } catch {
    return false
  }
}

async function proxyMemeImage(req, res) {
  const requestUrl = new URL(req.url, 'http://localhost')
  const target = requestUrl.searchParams.get('url')

  if (!isAllowedImageUrl(target)) {
    res.statusCode = 400
    res.end('Invalid image URL')
    return
  }

  try {
    const upstream = await fetch(target)
    if (!upstream.ok) {
      res.statusCode = upstream.status
      res.end('Failed to fetch image')
      return
    }

    const contentType = upstream.headers.get('content-type') || 'image/jpeg'
    const buffer = Buffer.from(await upstream.arrayBuffer())
    res.setHeader('Content-Type', contentType)
    res.setHeader('Access-Control-Allow-Origin', '*')
    res.setHeader('Cache-Control', 'public, max-age=86400')
    res.end(buffer)
  } catch {
    res.statusCode = 502
    res.end('Image proxy failed')
  }
}

function memeImageProxyPlugin() {
  const attach = (server) => {
    server.middlewares.use('/api/meme-image', (req, res) => {
      proxyMemeImage(req, res)
    })
  }

  return {
    name: 'meme-image-proxy',
    configureServer: attach,
    configurePreviewServer: attach,
  }
}

export default defineConfig({
  plugins: [react(), memeImageProxyPlugin()],
})
