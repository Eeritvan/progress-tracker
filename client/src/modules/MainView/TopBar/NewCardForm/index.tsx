import { revalidateLogic, useForm } from '@tanstack/react-form'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import Button from '@/lib/components/Button'
import FormField from '@/lib/components/FormField'
import ColorSelector from './ColorSelector'
import IconSelector from './IconSelector'
import type { Card } from '@/lib/types/card'
import { useCardQueryScope } from '@/lib/hooks/useCardsQuery'
import { COLORS, ICONS } from '@/lib/utils/constants'
import { createTracker } from '@/api'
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
  const queryClient = useQueryClient()
  const { isGuest, queryKey } = useCardQueryScope()
  const [submitError, setSubmitError] = useState<string>()

  const addCardMutate = useMutation({
    mutationFn: (data: CardData) =>
      createTracker(data.title, data.desc || ''),
    onSuccess: async (tracker, data) => {
      await queryClient.cancelQueries({ queryKey })
      const card = {
        ...trackerToCard(tracker),
        color: data.color,
        icon: data.icon
      }
      queryClient.setQueryData<Card[]>(queryKey, (cards) => [
        card,
        ...(cards ?? [])
      ])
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
        if (!isGuest) {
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
          queryClient.setQueryData<Card[]>(queryKey, (cards) => [
            newCard,
            ...(cards ?? [])
          ])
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
