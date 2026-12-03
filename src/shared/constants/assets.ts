/**
 * Sunday Swirls — Media asset manifest.
 * Every file in public/media/ and public/sprites/ is listed here.
 */
export const MEDIA = {
  /* ── Logo ── */
  logoSvg:        '/media/image.svg',
  logoRaster:     '/media/logo-raster.png',

  /* ── Box product images (menu cards + combo display) ── */
  box1:           '/media/box-1.png',   // Original Cinnamon Rolls
  box2:           '/media/box-2.png',   // Strawberry Rolls
  box3:           '/media/box-3.png',   // Chocolate Rolls
  box4:           '/media/box-4.png',   // Biscoff Cinnamon Rolls

  /* ── Picks (Our Roaster section) ── */
  pickStrawberry: '/media/picks-1.png',
  pickChocolate:  '/media/picks-3.png',
  pickOriginal:   '/media/picks-4.png',
  pickBiscoff:    '/media/picks-5.png',

  /* ── Doily backdrop ── */
  underPicks:     '/media/under-picks.png',

  /* ── Thank-you card ── */
  card:           '/media/card.png',

  /* ── Decorative stickers ── */
  sticker0:       '/media/sticker-0.png',
  sticker1:       '/media/sticker-1.png',
  sticker2:       '/media/sticker-2.png',
  sticker3:       '/media/sticker-3.png',
  sticker4:       '/media/sticker-4.png',
  sticker5:       '/media/sticker-5.png',
  sticker6:       '/media/sticker-6.png',
  sticker7:       '/media/sticker-7.png',
  sticker8:       '/media/sticker-8.png',
  sticker9:       '/media/sticker-9.png',
  sticker10:      '/media/sticker-10.png',
  sticker11:      '/media/sticker-11.png',

  /* ── Background videos ── */
  videoStory:     '/media/video-story.mp4',
  videoOrder:     '/media/video-order.mp4',
  videoContact:   '/media/video-contact.mp4',
} as const

/** Hero burst sprites (extracted from logo PNG via sharp) */
export const SPRITES = {
  hibiscus:      '/sprites/hibiscus.png',
  passionflower: '/sprites/passionflower.png',
  cinnamon:      '/sprites/cinnamon.png',
  coconut:       '/sprites/coconut.png',
  nutmeg:        '/sprites/nutmeg.png',
  leaves:        '/sprites/leaves.png',
  /** New elongated petal sprites for the botanical bloom animation */
  petal1:        '/sprites/sprites%20(1).png',
  petal2:        '/sprites/sprites%20(2).png',
  petal3:        '/sprites/sprites%20(3).png',
  petal4:        '/sprites/sprites%20(4).png',
  petal5:        '/sprites/sprites%20(5).png',
  petal6:        '/sprites/sprites%20(6).png',
} as const

export type MediaKey = keyof typeof MEDIA
export type SpriteKey = keyof typeof SPRITES
