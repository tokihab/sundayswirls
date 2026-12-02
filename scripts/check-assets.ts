#!/usr/bin/env node
/**
 * scripts/check-assets.ts
 *
 * Verifies every file in public/media/ is referenced in src/shared/constants/assets.ts.
 * Exits 1 if any file is orphaned (not in the manifest).
 *
 * Run: npx tsx scripts/check-assets.ts
 */
import * as fs from 'fs'
import * as path from 'path'

// Dynamic import to avoid needing tsx for the MEDIA object itself
const assetsPath = path.resolve(__dirname, '../src/shared/constants/assets.ts')
const content = fs.readFileSync(assetsPath, 'utf8')

// Extract all '/media/...' paths from the manifest
const manifestFiles = new Set(
  [...content.matchAll(/['"]\/media\/([^'"]+)['"]/g)].map((m) => m[1]),
)

const mediaDir = path.resolve(__dirname, '../public/media')
const diskFiles = fs.readdirSync(mediaDir).filter((f) => !f.startsWith('.'))

const orphaned = diskFiles.filter((f) => !manifestFiles.has(f))
const missing = [...manifestFiles].filter((f) => !diskFiles.includes(f))

let ok = true

if (orphaned.length > 0) {
  console.error('❌ Files in public/media/ NOT in manifest:')
  orphaned.forEach((f) => console.error('  •', f))
  ok = false
}

if (missing.length > 0) {
  console.error('❌ Manifest entries with NO file on disk:')
  missing.forEach((f) => console.error('  •', f))
  ok = false
}

if (ok) {
  console.log(`✅ Asset check PASSED — all ${diskFiles.length} media files are accounted for.`)
} else {
  process.exit(1)
}
