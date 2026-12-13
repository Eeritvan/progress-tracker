import Button from '@/lib/components/Button'
import FormField from '@/lib/components/FormField'
import ColorSelector from './ColorSelector'
import IconSelector from './IconSelector'
import { SubmitHandler, useForm } from 'react-hook-form'
import { valibotResolver } from '@hookform/resolvers/valibot'
import useCardsSlice, { Card } from '@/lib/store/cardListStore'
import {
  object,
  pipe,
  string,
  minLength,
  picklist,
  InferInput,
  optional
} from 'valibot'
import { COLORS, ICONS } from '@/lib/utils/constants'
import { createTracker } from '@/api'
import { useMutation } from '@tanstack/react-query'
import useSkipSlice from '@/lib/store/skippedAuthStore'
import { trackerToCard } from '@/lib/utils/trackerToCard'

const newCardSchema = object({
  title: pipe(
    string('title is required'),
    minLength(3, 'Needs to be at least 3 characters')
  ),
  desc: optional(string('description is required')),
  color: picklist(COLORS, 'Please select your color.'),
  icon: picklist(ICONS, 'Please select your icon.')
})

type CardData = InferInput<typeof newCardSchema>

const NewCardform = () => {
  const addNewCard = useCardsSlice((state) => state.addNewCard)
  const skipped = useSkipSlice((state) => state.skipped)

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting }
  } = useForm<CardData>({
    resolver: valibotResolver(newCardSchema)
  })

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

  const onSubmit: SubmitHandler<CardData> = async (data) => {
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
      setError('root', {
        message: error instanceof Error
          ? error.message
          : 'Could not create tracker'
      })
    }
  }

  return (
    <form
      className='bg-cardbg rounded-xl p-2'
      onSubmit={handleSubmit(onSubmit)}
    >
      <FormField
        type='text'
        error={errors.title?.message}
        register={register}
        name='title'
        placeholder='title'
      />
      <FormField
        type='text'
        error={errors.desc?.message}
        register={register}
        name='desc'
        placeholder='description'
      />
      <ColorSelector register={register} error={errors.color?.message} />
      <IconSelector register={register} error={errors.icon?.message} />
      <Button
        isSubmitting={isSubmitting}
        error={errors.root?.message}
      />
    </form>
  )
}

export default NewCardform
