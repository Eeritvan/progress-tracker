import { revalidateLogic, useForm } from '@tanstack/react-form'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import { login } from '@/api'
import { useLocalStorage } from '@/lib/hooks/useLocalStorage'
import FormField from '@/lib/components/FormField'
import Button from '@/lib/components/Button'

interface FormData {
  username: string
  password: string
}

const Login = () => {
  const queryClient = useQueryClient()
  const { setItem } = useLocalStorage('user-info')
  const [submitError, setSubmitError] = useState<string>()

  const loginMutate = useMutation({
    mutationFn: (data: FormData) => login(data.username, data.password),
    onSuccess: (user) => {
      setItem(user)
      queryClient.invalidateQueries({ queryKey: ['token'] })
    }
  })

  const form = useForm({
    defaultValues: {
      username: '',
      password: ''
    } satisfies FormData,
    validationLogic: revalidateLogic({
      mode: 'submit',
      modeAfterSubmission: 'change'
    }),
    onSubmit: async ({ value }) => {
      setSubmitError(undefined)
      try {
        await loginMutate.mutateAsync(value)
      } catch (error) {
        setSubmitError(error instanceof Error ? error.message : 'Login failed')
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
          onChange: ({ value }) =>
            value.length === 0 ? 'password is required' : undefined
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
      <form.Subscribe
        selector={(state) => state.isSubmitting}
        children={(isSubmitting) => (
          <Button isSubmitting={isSubmitting} error={submitError} />
        )}
      />
    </form>
  )
}

export default Login
