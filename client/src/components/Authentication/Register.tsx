import { revalidateLogic, useForm } from '@tanstack/react-form'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import { register as registerUser } from '@/api'
import { useLocalStorage } from '@/lib/hooks/useLocalStorage'
import FormField from '@/lib/components/FormField'
import Button from '@/lib/components/Button'

interface FormData {
  username: string
  password: string
  passwordConfirm: string
}

const Register = () => {
  const queryClient = useQueryClient()
  const { setItem } = useLocalStorage('user-info')
  const [submitError, setSubmitError] = useState<string>()

  const registerMutate = useMutation({
    mutationFn: (data: FormData) => registerUser(
      data.username,
      data.password,
      data.passwordConfirm
    ),
    onSuccess: (user) => {
      setItem(user)
      queryClient.invalidateQueries({ queryKey: ['token'] })
    }
  })

  const form = useForm({
    defaultValues: {
      username: '',
      password: '',
      passwordConfirm: ''
    } satisfies FormData,
    validationLogic: revalidateLogic({
      mode: 'submit',
      modeAfterSubmission: 'change'
    }),
    onSubmit: async ({ value }) => {
      setSubmitError(undefined)
      try {
        await registerMutate.mutateAsync(value)
      } catch (error) {
        setSubmitError(
          error instanceof Error ? error.message : 'Registration failed'
        )
      }
    }
  })

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault()
        event.stopPropagation()
        void form.handleSubmit()
      }}
    >
      <form.Field
        name='username'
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
            placeholder='username'
          />
        )}
      </form.Field>
      <form.Field
        name='password'
        validators={{
          onChange: ({ value }) => {
            if (value.length === 0) return 'password cant be empty'
            if (value.length < 8) {
              return 'the password must be at least 8 characters long'
            }
            return undefined
          }
        }}
      >
        {(field) => (
          <FormField
            type='password'
            error={field.state.meta.errors[0]}
            name={field.name}
            value={field.state.value}
            onChange={field.handleChange}
            onBlur={field.handleBlur}
            placeholder='password'
          />
        )}
      </form.Field>
      <form.Field
        name='passwordConfirm'
        validators={{
          onChangeListenTo: ['password'],
          onChange: ({ value, fieldApi }) =>
            value === fieldApi.form.getFieldValue('password')
              ? undefined
              : 'The two passwords do not match.'
        }}
      >
        {(field) => (
          <FormField
            type='password'
            error={field.state.meta.errors[0]}
            name={field.name}
            value={field.state.value}
            onChange={field.handleChange}
            onBlur={field.handleBlur}
            placeholder='confirm password'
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

export default Register
