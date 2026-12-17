import fs from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'

const root = process.cwd()
const sourceDir = path.join(root, 'src/assets')
const output = path.join(root, 'public/hero-dithered.webp')
const source = fs.existsSync(sourceDir)
  ? fs.readdirSync(sourceDir).find((name) => /^hero-source\.(png|jpe?g|webp|tiff?)$/i.test(name))
  : undefined

if (source) {
  const base = await sharp(path.join(sourceDir, source)).resize({ width: 1400, height: 900, fit: 'cover' }).greyscale().normalise().modulate({ brightness: 1.08 }).tint('#8dff79').threshold(112).png().toBuffer()
  const halftone = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1400" height="900"><defs><pattern id="dots" width="6" height="6" patternUnits="userSpaceOnUse"><circle cx="1.5" cy="1.5" r="1.1" fill="#020802" opacity=".42"/></pattern></defs><rect width="100%" height="100%" fill="url(#dots)"/></svg>`)
  await sharp(base).composite([{ input: halftone, blend: 'multiply' }]).webp({ quality: 84, effort: 5 }).toFile(output)
  console.log(`Processed ${source} -> public/hero-dithered.webp`)
} else {
  const width = 1200, height = 760
  const cells = []
  for (let y = 0; y < height; y += 12) {
    for (let x = 0; x < width; x += 12) {
      const wave = Math.sin(x * 0.014 + y * 0.008) + Math.cos(y * 0.021 - x * 0.006)
      const eye = Math.exp(-(((x - 600) / 430) ** 2 + ((y - 360) / 175) ** 2) * 2.3)
      const value = Math.max(0, Math.min(1, (wave * 0.12 + eye * 0.9 + 0.12)))
      if (value > 0.16) cells.push(`<rect x="${x}" y="${y}" width="${value > 0.6 ? 7 : 3}" height="${value > 0.6 ? 7 : 3}" fill="#${value > 0.6 ? 'c7ff9b' : '39ff14'}" opacity="${(0.22 + value * 0.72).toFixed(2)}"/>`)
    }
  }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}"><rect width="100%" height="100%" fill="#030603"/>${cells.join('')}</svg>`
  await sharp(Buffer.from(svg)).webp({ quality: 85, effort: 5 }).toFile(output)
  console.log('Generated procedural dither placeholder -> public/hero-dithered.webp')
}
//this script handles missing missing assests file aswell