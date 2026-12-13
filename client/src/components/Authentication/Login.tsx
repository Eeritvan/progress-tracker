import { SubmitHandler, useForm } from 'react-hook-form'
import { valibotResolver } from '@hookform/resolvers/valibot'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { login } from '@/api'
import { useLocalStorage } from '@/lib/hooks/useLocalStorage'
import FormField from '@/lib/components/FormField'
import Button from '@/lib/components/Button'
import { object, pipe, string, minLength, InferInput } from 'valibot'

const loginSchema = object({
  username: pipe(
    string('username is required'),
    minLength(3, 'Needs to be at least 3 characters')
  ),
  password: string('password is required')
})

type FormData = InferInput<typeof loginSchema>

const Login = () => {
  const queryClient = useQueryClient()
  const { setItem } = useLocalStorage('user-info')

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting }
  } = useForm<FormData>({
    resolver: valibotResolver(loginSchema)
  })

  const loginMutate = useMutation({
    mutationFn: (data: FormData) => login(data.username, data.password),
    onSuccess: (user) => {
      setItem(user)
      queryClient.invalidateQueries({ queryKey: ['token'] })
    }
  })

  const onSubmit: SubmitHandler<FormData> = async (data) => {
    try {
      await loginMutate.mutateAsync(data)
    } catch (error) {
      setError('root', {
        message: error instanceof Error ? error.message : 'Login failed'
      })
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <FormField
        type='text'
        error={errors.username?.message}
        register={register}
        name='username'
        placeholder='username'
      />
      <FormField
        type='password'
        error={errors.password?.message}
        register={register}
        name='password'
        placeholder='password'
      />
      <Button isSubmitting={isSubmitting} error={errors.root?.message} />
    </form>
  )
}

export default Login
