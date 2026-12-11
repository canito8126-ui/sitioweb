export type ExperienceKey =
  | 'nocturnal'
  | 'birds'
  | 'waterfalls'
  | 'catarata'
  | 'tesoro'
  | 'vuelta'
  | 'blueFalls'
  | 'forest'
  | 'naturalist'
  | 'rioAgrio'
  | 'cooking'

/** Per-person prices in USD. Shared by the homepage preview and the experiences page. */
export const EXPERIENCE_PRICES: Record<ExperienceKey, string> = {
  nocturnal: '$38',
  birds: '$38',
  waterfalls: '$65',
  catarata: '$50',
  tesoro: '$50',
  vuelta: '$65',
  blueFalls: '$60',
  forest: '$55',
  naturalist: '$38',
  rioAgrio: '$60',
  cooking: '$55',
}
