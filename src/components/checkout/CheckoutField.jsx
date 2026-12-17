import { useFormContext } from 'react-hook-form';

export function CheckoutField({
  name,
  label,
  optional = false,
  as: FieldComponent = 'input',
  ...inputProps
}) {
  const {
    register,
    formState: { errors },
  } = useFormContext();

  const error = errors[name]?.message;
  const errorId = `${name}-error`;
  const isTextarea = FieldComponent === 'textarea';

  return (
    <div className="field">
      <label className="field-label" htmlFor={name}>
        {label}
        {optional && (
          <>
            {' '}
            <span className="field-optional">необов’язково</span>
          </>
        )}
      </label>
      <FieldComponent
        id={name}
        className={`field-input${isTextarea ? ' field-textarea' : ''}${error ? ' has-error' : ''}`}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        {...inputProps}
        {...register(name)}
      />
      {error && (
        <p className="field-error" id={errorId} role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
