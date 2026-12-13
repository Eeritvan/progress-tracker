interface FormFieldProps {
  type: string
  error?: string
  name: string
  value: string
  onChange: (value: string) => void
  onBlur: () => void
  placeholder: string
}

const FormField = ({
  type,
  error,
  name,
  value,
  onChange,
  onBlur,
  placeholder
}: FormFieldProps) => {
  return (
    <>
      <div className='flex relative my-4'>
        <input
          id={name}
          name={name}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          onBlur={onBlur}
          type={type}
          placeholder={placeholder}
          className={`w-[400px] h-12 rounded-xl p-4 border-2 ${
            error ? 'border-red-500' : 'border-neutral-200'
          }`}
        />
      </div>
      <div>
        {error && <p>{error}</p>}
      </div>
    </>
  )
}

export default FormField
