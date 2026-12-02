/**
 * Sunday Swirls — Global business constants.
 * Single source of truth for values used across multiple components.
 */

/** Pre-order lead time in hours. Used in hero, ordering section, and delivery date picker. */
export const LEAD_TIME_HOURS = 24

/** WhatsApp contact number (international format, no +). */
export const WHATSAPP_NUMBER = '31613321357'

/** Homemade ordering URL. */
export const HOMEMADE_URL =
  'https://www.homemademeals.net/en/m/sunday-swirls-mwewx2q3/6af6f8de0fc12087dc00caf2'

/** Instagram profile URL. */
export const INSTAGRAM_URL = 'https://www.instagram.com/sundayswirls.enschede/'

/** Business address. */
export const ADDRESS = {
  street: 'De Veldmaat 10',
  city: '7522NM Enschede',
  country: 'Netherlands',
} as const
