import { COLORS } from '@/lib/utils/constants'

type Color = (typeof COLORS)[number]

interface Props {
  value: Color | ''
  onChange: (value: Color) => void
  onBlur?: () => void
  error?: string
}

const ColorSelector = (props: Props) => {
  return (
    <>
      <div class='flex'>
        {COLORS.map(color => (
          <div>
            <input
              type='radio'
              id={color}
              name='color'
              value={color}
              checked={props.value === color}
              onChange={() => props.onChange(color)}
              onBlur={props.onBlur}
              data-testid='color'
              class='appearance-none aspect-square rounded-lg m-1 h-7
                relative checked:before:absolute checked:before:w-3
                checked:before:h-3 checked:before:bg-black
                checked:before:rounded checked:before:top-1/2
                checked:before:left-1/2 checked:before:-translate-x-1/2
                checked:before:-translate-y-1/2'
              style={{ background: color }}
            />
          </div>
        ))}
      </div>
      {props.error && <span class='text-red-500 text-sm'>{props.error}</span>}
    </>
  )
}

export default ColorSelector
