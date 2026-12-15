interface Props {
  type: string // TODO: correct type for this one
  error?: string
  name: string
  value: string
  onChange: (value: string) => void
  onBlur?: () => void
  placeholder: string
}

// const FormField = ({
//   type,
//   error,
//   name,
//   value,
//   onChange,
//   onBlur,
//   placeholder
// }: Props) => {

const FormField = (props: Props) => {
  return (
    <>
      <div class='flex relative my-4'>
        <input
          id={props.name}
          name={props.name}
          value={props.value}
          onInput={(event) => props.onChange(event.target.value)}
          onBlur={props.onBlur}
          type={props.type}
          placeholder={props.placeholder}
          class={`w-100 h-12 rounded-xl p-4 border-2 ${
            props.error ? 'border-red-500' : 'border-neutral-200'
          }`}
        />
      </div>
      <div>
        {props.error && <p>{props.error}</p>}
      </div>
    </>
  )
}

export default FormField
