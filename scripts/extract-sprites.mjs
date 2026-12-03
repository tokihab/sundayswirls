/**
 * scripts/extract-sprites.mjs
 * 
 * Crops 6 botanical regions from the high-res logo PNG and cleans the alpha mask
 * so each sprite is a standalone transparent element for the HeroLogoBurst.
 *
 * Run: node scripts/extract-sprites.mjs
 */
import sharp from 'sharp'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const SRC = path.resolve(__dirname, '../public/media/logo-raster.png')
const OUT = path.resolve(__dirname, '../public/sprites')

// Crop regions [left, top, width, height] on a 1024×1024 source
// Coordinates chosen by visual inspection of the logo anatomy
const SPRITES = [
  { name: 'hibiscus',      left: 150, top: 120, width: 380, height: 360 }, // red flower + green leaves (upper-left)
  { name: 'passionflower',  left: 500, top: 100, width: 320, height: 310 }, // blue/green flower (upper-right)
  { name: 'cinnamon',       left: 140, top: 480, width: 370, height: 280 }, // cinnamon sticks + allspice (lower-left)
  { name: 'coconut',        left: 550, top: 400, width: 320, height: 310 }, // coconut half + leaf (lower-right)
  { name: 'nutmeg',         left: 340, top: 540, width: 260, height: 240 }, // nutmeg + mace pods (bottom-center)
  { name: 'leaves',         left: 160, top: 150, width: 200, height: 240 }, // standalone green leaves (top-left cluster)
]

async function extractSprite({ name, left, top, width, height }) {
  const cropped = await sharp(SRC)
    .extract({ left, top, width, height })
    .ensureAlpha()
    .toBuffer()

  // Clean alpha: threshold the white/near-white background to transparent
  // Any pixel with ALL of R>240, G>240, B>240 gets alpha=0
  const { data, info } = await sharp(cropped)
    .raw()
    .toBuffer({ resolveWithObject: true })

  const pixels = Buffer.from(data)
  for (let i = 0; i < pixels.length; i += 4) {
    const r = pixels[i], g = pixels[i + 1], b = pixels[i + 2]
    // Remove white/near-white background
    if (r > 235 && g > 235 && b > 235) {
      pixels[i + 3] = 0 // set alpha to 0
    }
    // Also soften near-white edges (anti-alias)
    else if (r > 220 && g > 220 && b > 220) {
      pixels[i + 3] = Math.min(pixels[i + 3], 128)
    }
  }

  await sharp(pixels, {
    raw: { width: info.width, height: info.height, channels: 4 }
  })
    .png()
    .toFile(path.join(OUT, `${name}.png`))

  console.log(`  ✓ ${name}.png  (${width}×${height})`)
}

console.log('Extracting logo sprites...')
for (const sprite of SPRITES) {
  await extractSprite(sprite)
}
console.log(`Done — ${SPRITES.length} sprites in public/sprites/`)
