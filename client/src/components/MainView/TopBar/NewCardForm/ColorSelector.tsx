import { COLORS } from '@/lib/utils/constants'

type Color = (typeof COLORS)[number]

interface ColorSelectorProps {
  value: Color | ''
  onChange: (value: Color) => void
  onBlur: () => void
  error?: string
}

const ColorSelector = ({
  value,
  onChange,
  onBlur,
  error
}: ColorSelectorProps) => {
  return (
    <>
      <div className='flex'>
        {COLORS.map(color => (
          <div key={color}>
            <input
              type='radio'
              id={color}
              name='color'
              value={color}
              checked={value === color}
              onChange={() => onChange(color)}
              onBlur={onBlur}
              data-testid='color'
              className='appearance-none aspect-square rounded-lg m-1 h-7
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
      {error && <span className='text-red-500 text-sm'>{error}</span>}
    </>
  )
}

export default ColorSelector
