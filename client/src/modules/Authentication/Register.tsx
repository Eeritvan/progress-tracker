import { createSignal } from "solid-js"
import Button from "@/lib/components/Button"
import FormField from "@/lib/components/FormField"
import { useLocalStorage } from "@/lib/hooks/useLocalStorage"
import { register as registerUser } from "./api"

const validateUsername = (value: string) =>
  value.length < 3 ? "Needs to be at least 3 characters" : undefined

const validatePassword = (value: string) => {
  if (value.length === 0) return "Password can't be empty"
  if (value.length < 8) return "Password must be at least 8 characters long"
  return undefined
}

const validatePasswordConfirm = (value: string, password: string) =>
  value === password ? undefined : "The two passwords do not match."

const Register = () => {
  const [username, setUsername] = createSignal("")
  const [password, setPassword] = createSignal("")
  const [passwordConfirm, setPasswordConfirm] = createSignal("")
  const [showValidationErrors, setShowValidationErrors] = createSignal(false)
  const [isSubmitting, setIsSubmitting] = createSignal(false)
  const [submitError, setSubmitError] = createSignal<string | undefined>()
  const { setItem } = useLocalStorage("user-info")

  const usernameError = () =>
    showValidationErrors() ? validateUsername(username()) : undefined
  const passwordError = () =>
    showValidationErrors() ? validatePassword(password()) : undefined
  const passwordConfirmError = () =>
    showValidationErrors()
      ? validatePasswordConfirm(passwordConfirm(), password())
      : undefined

  const handleSubmit = async (event: SubmitEvent) => {
    event.preventDefault()
    if (isSubmitting()) return

    setShowValidationErrors(true)
    setSubmitError(undefined)

    const validationErrors = [
      validateUsername(username()),
      validatePassword(password()),
      validatePasswordConfirm(passwordConfirm(), password()),
    ]
    if (validationErrors.some(Boolean)) return

    setIsSubmitting(true)

    try {
      const user = await registerUser(
        username(),
        password(),
        passwordConfirm(),
      )
      setItem(user)
    } catch (error) {
      setSubmitError(
        error instanceof Error ? error.message : "Registration failed",
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <FormField
        type="text"
        error={usernameError()}
        name="username"
        value={username()}
        onChange={setUsername}
        placeholder="username"
      />
      <FormField
        type="password"
        error={passwordError()}
        name="password"
        value={password()}
        onChange={setPassword}
        placeholder="password"
      />
      <FormField
        type="password"
        error={passwordConfirmError()}
        name="passwordConfirm"
        value={passwordConfirm()}
        onChange={setPasswordConfirm}
        placeholder="confirm password"
      />
      <Button isSubmitting={isSubmitting()} error={submitError()} />
    </form>
  )
}

export default Register
