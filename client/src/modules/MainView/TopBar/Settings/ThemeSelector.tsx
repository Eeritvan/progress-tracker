import { THEMES } from '@/lib/utils/constants'
import { useLocalStorage } from '@/lib/hooks/useLocalStorage'

const ThemeSelector = () => {
  const { setItem, getItem } = useLocalStorage('theme')

  const handleChange = (e) => { // TODO: type here
    setItem(e.target.value)
  }

  return (
    <select
      onChange={(e) => handleChange(e)}
      defaultSelected={getItem()}
    >
      {THEMES.map(x => (
        <option value={x}>
          {x}
        </option>
      ))}
    </select>
  )
}

export default ThemeSelector
