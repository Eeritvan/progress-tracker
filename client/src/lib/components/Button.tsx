interface Props {
  isSubmitting?: boolean
  error?: string
}

const Button = (props: Props) => {
  return (
    <>
      <button
        disabled={props.isSubmitting}
        type='submit'
        class='bg-blue-600 rounded-xl h-12 w-100 text-white font-bold'
      >
        {props.isSubmitting ? 'loading' : 'Continue'}
      </button>
      {props.error && <p>{props.error}</p>}
    </>
  )
}

export default Button
