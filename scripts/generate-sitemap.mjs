import fs from 'node:fs'
const base = process.env.VITE_SITE_URL?.replace(/\/$/, '')
if (!base) {
  console.log('Skipping sitemap: set VITE_SITE_URL to the deployed origin.')
  process.exit(0)
}
const routes = ['/', '/about', '/projects', '/stack', '/experience', '/contact']
const urls = routes.map(route => `<url><loc>${base}${route}</loc></url>`).join('')
fs.writeFileSync('public/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`)
const robotsPath = 'public/robots.txt'
const robots = fs.readFileSync(robotsPath, 'utf8').replace(/\n?Sitemap:.*\n?/g, '')
fs.writeFileSync(robotsPath, `${robots.trim()}\nSitemap: ${base}/sitemap.xml\n`)
console.log('Generated public/sitemap.xml')
