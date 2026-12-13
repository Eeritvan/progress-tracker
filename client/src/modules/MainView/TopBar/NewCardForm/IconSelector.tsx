import { ICONS } from '@/lib/utils/constants'
import { ICON_COMPONENTS } from '@/lib/utils/iconComponents'

type Icon = (typeof ICONS)[number]

interface Props {
  value: Icon | ''
  onChange: (value: Icon) => void
  onBlur: () => void
  error?: string
}

const IconSelector = ({
  value,
  onChange,
  onBlur,
  error
}: Props) => {
  return (
    <>
      <div className='flex'>
        {ICONS.map(icon => {
          const IconComponent = ICON_COMPONENTS[icon]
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
