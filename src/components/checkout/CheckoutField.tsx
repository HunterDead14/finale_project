import { useFormContext } from 'react-hook-form';
import type { CheckoutFormInput } from '../../schemas/checkoutSchema';

export type CheckoutFieldName =
  'name' | 'email' | 'phone' | 'city' | 'warehouse' | 'address' | 'comment';

interface CheckoutFieldProps {
  name: CheckoutFieldName;
  label: string;
  optional?: boolean;
  as?: 'input' | 'textarea';
  type?: 'text' | 'email' | 'tel';
  autoComplete?: string;
  placeholder?: string;
  rows?: number;
}

export function CheckoutField({
  name,
  label,
  optional = false,
  as: FieldComponent = 'input',
  type = 'text',
  autoComplete,
  placeholder,
  rows = 3,
}: CheckoutFieldProps) {
  const {
    register,
    formState: { errors },
  } = useFormContext<CheckoutFormInput>();

  const rawError = errors[name]?.message;
  const error = typeof rawError === 'string' ? rawError : undefined;
  const errorId = `${name}-error`;
  const isTextarea = FieldComponent === 'textarea';
  const registration = register(name);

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
      {isTextarea ? (
        <textarea
          {...registration}
          id={name}
          rows={rows}
          placeholder={placeholder}
          className={`field-input field-textarea${error ? ' has-error' : ''}`}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
        />
      ) : (
        <input
          {...registration}
          id={name}
          type={type}
          autoComplete={autoComplete}
          placeholder={placeholder}
          className={`field-input${error ? ' has-error' : ''}`}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
        />
      )}
      {error && (
        <p className="field-error" id={errorId} role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
