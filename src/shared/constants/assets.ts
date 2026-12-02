/**
 * Sunday Swirls — Media asset manifest.
 *
 * Every file in public/media/ MUST be listed here.
 * The check script (scripts/check-assets.ts) will fail if any file
 * in public/media/ is not referenced in this object.
 *
 * Naming convention: kebab-case, extensions preserved.
 *
 * TODOs from the original spec:
 * - picks-2.png (picks (2).png): Not provided in source folder.
 * - combo-1.png … combo-4.png: Not provided in source folder.
 * - background videos (1).mp4: Substituted with video-roll-1.mp4 from root assets.
 */
export const MEDIA = {
  /* ── Logo ── */
  logoSvg:        '/media/image.svg',
  logoRaster:     '/media/logo-raster.png',

  /* ── Boxes (menu/combo product images) ── */
  box1:           '/media/box-1.png',
  box2:           '/media/box-2.png',
  box3:           '/media/box-3.png',
  box4:           '/media/box-4.png',

  /* ── Picks (Our Roaster section) ── */
  pickStrawberry: '/media/picks-1.png',
  // picks-2 not provided (TODO)
  pickChocolate:  '/media/picks-3.png',
  pickOriginal:   '/media/picks-4.png',
  pickBiscoff:    '/media/picks-5.png',

  /* ── Doily backdrop ── */
  underPicks:     '/media/under-picks.png',

  /* ── Thank-you card ── */
  card:           '/media/card.png',

  /* ── Decorative stickers (scatter across site) ── */
  sticker0:       '/media/sticker-0.png',
  sticker1:       '/media/sticker-1.png',
  sticker2:       '/media/sticker-2.png',
  sticker3:       '/media/sticker-3.png',
  sticker4:       '/media/sticker-4.png',
  sticker5:       '/media/sticker-5.png',
  sticker6:       '/media/sticker-6.png',
  sticker7:       '/media/sticker-7.png',

  /* ── Background videos ── */
  videoStory:     '/media/video-story.mp4',
  videoOrder:     '/media/video-order.mp4',
  videoContact:   '/media/video-contact.mp4',
} as const

export type MediaKey = keyof typeof MEDIA
