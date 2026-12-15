import { ICONS } from '@/lib/utils/constants'
import { ICON_COMPONENTS } from '@/lib/utils/iconComponents'

type Icon = (typeof ICONS)[number]

interface Props {
  value: Icon | ''
  onChange: (value: Icon) => void
  onBlur?: () => void
  error?: string
}

const IconSelector = (props: Props) => {
  return (
    <>
      <div class='flex'>
        {ICONS.map(icon => {
          const IconComponent = ICON_COMPONENTS[icon]
          return (
            <div>
              <input
                type='radio'
                id={icon}
                name='icon'
                value={icon}
                checked={props.value === icon}
                onChange={() => props.onChange(icon)}
                onBlur={props.onBlur}
                data-testid='icon'
                class='appearance-none bg-iconbg aspect-square rounded-lg m-1 h-7 checked:bg-neutral-50'
              />
              <label
                for={icon}
                class='absolute -translate-x-7 translate-y-1.5 text-neutral-950'
              >
                <IconComponent size={20} />
              </label>
            </div>
          )
        })}
      </div>
      {props.error && <span class='text-red-500 text-sm'>{props.error}</span>}
    </>
  )
}

export default IconSelector
