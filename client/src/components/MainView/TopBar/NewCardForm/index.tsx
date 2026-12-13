import { revalidateLogic, useForm } from '@tanstack/react-form'
import { useMutation } from '@tanstack/react-query'
import { useState } from 'react'
import Button from '@/lib/components/Button'
import FormField from '@/lib/components/FormField'
import ColorSelector from './ColorSelector'
import IconSelector from './IconSelector'
import useCardsSlice, { Card } from '@/lib/store/cardListStore'
import { COLORS, ICONS } from '@/lib/utils/constants'
import { createTracker } from '@/api'
import useSkipSlice from '@/lib/store/skippedAuthStore'
import { trackerToCard } from '@/lib/utils/trackerToCard'

type Color = (typeof COLORS)[number]
type Icon = (typeof ICONS)[number]

interface CardData {
  title: string
  desc: string
  color: Color
  icon: Icon
}

interface NewCardFormData extends Omit<CardData, 'color' | 'icon'> {
  color: Color | ''
  icon: Icon | ''
}

const defaultValues: NewCardFormData = {
  title: '',
  desc: '',
  color: '',
  icon: ''
}

const NewCardform = () => {
  const addNewCard = useCardsSlice((state) => state.addNewCard)
  const skipped = useSkipSlice((state) => state.skipped)
  const [submitError, setSubmitError] = useState<string>()

  const addCardMutate = useMutation({
    mutationFn: (data: CardData) =>
      createTracker(data.title, data.desc || ''),
    onSuccess: (tracker, data) => {
      // TODO: persist selected color and icon when the REST API supports them.
      addNewCard({
        ...trackerToCard(tracker),
        color: data.color,
        icon: data.icon
      })
    }
  })

  const form = useForm({
    defaultValues,
    validationLogic: revalidateLogic({
      mode: 'submit',
      modeAfterSubmission: 'change'
    }),
    onSubmit: async ({ value }) => {
      setSubmitError(undefined)
      if (value.color === '' || value.icon === '') return

      const data: CardData = {
        ...value,
        color: value.color,
        icon: value.icon
      }

      try {
        if (!skipped) {
          await addCardMutate.mutateAsync(data)
        } else {
          const newCard: Card = {
            id: crypto.randomUUID(),
            title: data.title,
            desc: data.desc,
            completedDays: new Set<string>(),
            color: data.color,
            icon: data.icon
          }
          addNewCard(newCard)
        }
      } catch (error) {
        setSubmitError(
          error instanceof Error ? error.message : 'Could not create tracker'
        )
      }
    }
  })

  return (
    <form
      className='bg-cardbg rounded-xl p-2'
      onSubmit={(event) => {
        event.preventDefault()
        event.stopPropagation()
        void form.handleSubmit()
      }}
    >
      <form.Field
        name='title'
        validators={{
          onChange: ({ value }) =>
            value.length < 3 ? 'Needs to be at least 3 characters' : undefined
        }}
      >
        {(field) => (
          <FormField
            type='text'
            error={field.state.meta.errors[0]}
            name={field.name}
            value={field.state.value}
            onChange={field.handleChange}
            onBlur={field.handleBlur}
            placeholder='title'
          />
        )}
      </form.Field>
      <form.Field name='desc'>
        {(field) => (
          <FormField
            type='text'
            error={field.state.meta.errors[0]}
            name={field.name}
            value={field.state.value}
            onChange={field.handleChange}
            onBlur={field.handleBlur}
            placeholder='description'
          />
        )}
      </form.Field>
      <form.Field
        name='color'
        validators={{
          onChange: ({ value }) =>
            value === '' ? 'Please select your color.' : undefined
        }}
      >
        {(field) => (
          <ColorSelector
            value={field.state.value}
            onChange={(color) => field.handleChange(color)}
            onBlur={field.handleBlur}
            error={field.state.meta.errors[0]}
          />
        )}
      </form.Field>
      <form.Field
        name='icon'
        validators={{
          onChange: ({ value }) =>
            value === '' ? 'Please select your icon.' : undefined
        }}
      >
        {(field) => (
          <IconSelector
            value={field.state.value}
            onChange={(icon) => field.handleChange(icon)}
            onBlur={field.handleBlur}
            error={field.state.meta.errors[0]}
          />
        )}
      </form.Field>
      <form.Subscribe
        selector={(state) => state.isSubmitting}
        children={(isSubmitting) => (
          <Button isSubmitting={isSubmitting} error={submitError} />
        )}
      />
    </form>
  )
}

export default NewCardform
