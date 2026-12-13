import {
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
} from 'lucide-react'
import { ICONS } from '@/lib/utils/constants'

type Icon = (typeof ICONS)[number]

interface IconSelectorProps {
  value: Icon | ''
  onChange: (value: Icon) => void
  onBlur: () => void
  error?: string
}

const iconComponents = {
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
}

const IconSelector = ({
  value,
  onChange,
  onBlur,
  error
}: IconSelectorProps) => {
  return (
    <>
      <div className='flex'>
        {ICONS.map(icon => {
          const IconComponent = iconComponents[icon]
          return (
            <div key={icon}>
              <input
                type='radio'
                id={icon}
                name='icon'
                value={icon}
                checked={value === icon}
                onChange={() => onChange(icon)}
                onBlur={onBlur}
                data-testid='icon'
                className='appearance-none bg-iconbg aspect-square rounded-lg
                  m-1 h-7 checked:bg-neutral-50'
              />
              <label
                htmlFor={icon}
                className='absolute -translate-x-7 translate-y-1.5
                  text-neutral-950'
              >
                <IconComponent size={20} />
              </label>
            </div>
          )
        })}
      </div>
      {error && <span className='text-red-500 text-sm'>{error}</span>}
    </>
  )
}

export default IconSelector
