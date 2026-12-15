import {
  type LucideIcon,
  Book,
  Code,
  TentTree,
  School,
  AlarmClock,
  Brush,
  CalendarDays,
  Gamepad2,
  NotebookPen,
  Coffee,
  Wallet
} from '@lucide/solid'
import { ICONS } from '@/lib/utils/constants'

type IconName = (typeof ICONS)[number]

export const ICON_COMPONENTS = {
  Book,
  Code,
  TentTree,
  School,
  AlarmClock,
  Brush,
  CalendarDays,
  Gamepad2,
  NotebookPen,
  Coffee,
  Wallet
} satisfies Record<IconName, LucideIcon>
