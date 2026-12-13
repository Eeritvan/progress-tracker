import { COLORS, ICONS } from '@/lib/utils/constants'

export interface Card {
  id: string
  title: string
  desc?: string
  completedDays: Set<string>
  color: (typeof COLORS)[number]
  icon: (typeof ICONS)[number]
}
