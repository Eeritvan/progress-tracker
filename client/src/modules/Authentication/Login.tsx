import { createSignal } from "solid-js"
import Button from "@/lib/components/Button"
import FormField from "@/lib/components/FormField"
import { useLocalStorage } from "@/lib/hooks/useLocalStorage"
import { login } from "./api"

const Login = () => {
  const [username, setUsername] = createSignal("")
  const [password, setPassword] = createSignal("")
  const [isSubmitting, setIsSubmitting] = createSignal(false)
  const [submitError, setSubmitError] = createSignal<string | undefined>()

  const { setItem } = useLocalStorage("user-info")

  const handleSubmit = async (event: SubmitEvent) => {
    event.preventDefault()
    if (isSubmitting()) return

    setIsSubmitting(true)
    setSubmitError(undefined)

    try {
      const user = await login(username(), password())
      setItem(user)
    } catch (error) {
      setSubmitError(
        error instanceof Error ? error.message : "Login failed",
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <FormField
        type="text"
        name="username"
        value={username()}
        onChange={setUsername}
        placeholder="username"
      />
      <FormField
        type="password"
        name="password"
        value={password()}
        onChange={setPassword}
        placeholder="password"
      />
      <Button isSubmitting={isSubmitting()} error={submitError()} />
    </form>
  )
}

export default Login
