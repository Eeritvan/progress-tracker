import { createSignal } from 'solid-js'
import { createTracker } from '@/api'
import Button from '@/lib/components/Button'
import FormField from '@/lib/components/FormField'
import { COLORS, ICONS } from '@/lib/utils/constants'
import ColorSelector from './ColorSelector'
import IconSelector from './IconSelector'

type Color = (typeof COLORS)[number]
type Icon = (typeof ICONS)[number]

const validateTitle = (value: string) =>
  value.length < 3 ? 'Needs to be at least 3 characters' : undefined

const NewCardForm = () => {
  const [title, setTitle] = createSignal('')
  const [desc, setDesc] = createSignal('')
  const [color, setColor] = createSignal<Color | ''>('')
  const [icon, setIcon] = createSignal<Icon | ''>('')
  const [showValidationErrors, setShowValidationErrors] = createSignal(false)
  const [isSubmitting, setIsSubmitting] = createSignal(false)
  const [submitError, setSubmitError] = createSignal<string | undefined>()

  const titleError = () =>
    showValidationErrors() ? validateTitle(title()) : undefined
  const colorError = () =>
    showValidationErrors() && color() === ''
      ? 'Please select your color.'
      : undefined
  const iconError = () =>
    showValidationErrors() && icon() === ''
      ? 'Please select your icon.'
      : undefined

  const handleSubmit = async (event: SubmitEvent) => {
    event.preventDefault()
    if (isSubmitting()) return

    setShowValidationErrors(true)
    setSubmitError(undefined)

    const titleValue = title()
    const descValue = desc()
    const selectedColor = color()
    const selectedIcon = icon()

    if (
      validateTitle(titleValue) ||
      selectedColor === '' ||
      selectedIcon === ''
    ) {
      return
    }

    setIsSubmitting(true)

    try {
      await createTracker(titleValue, descValue || '')
    } catch (error) {
      setSubmitError(
        error instanceof Error ? error.message : 'Could not create tracker',
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form class='bg-cardbg rounded-xl p-2' onSubmit={handleSubmit}>
      <FormField
        type='text'
        error={titleError()}
        name='title'
        value={title()}
        onChange={setTitle}
        placeholder='title'
      />
      <FormField
        type='text'
        name='desc'
        value={desc()}
        onChange={setDesc}
        placeholder='description'
      />
      <ColorSelector
        value={color()}
        onChange={setColor}
        error={colorError()}
      />
      <IconSelector
        value={icon()}
        onChange={setIcon}
        error={iconError()}
      />
      <Button isSubmitting={isSubmitting()} error={submitError()} />
    </form>
  )
}

export default NewCardForm
