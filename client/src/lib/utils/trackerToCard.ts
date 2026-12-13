import type { Tracker } from '@/api'
import type { Card } from '@/lib/store/cardListStore'
import { COLORS, ICONS } from '@/lib/utils/constants'

export const trackerToCard = (tracker: Tracker): Card => {
  const colorIndex = Array.from(tracker.id).reduce(
    (sum, character) => sum + character.charCodeAt(0),
    0
  ) % COLORS.length
  const iconIndex = colorIndex % ICONS.length

  return {
    id: tracker.id,
    title: tracker.title,
    desc: tracker.description ?? undefined,
    completedDays: new Set(
      (tracker.completedDays ?? []).map((date) => date.split('T')[0])
    ),
    color: COLORS[colorIndex],
    icon: ICONS[iconIndex]
  }
}
