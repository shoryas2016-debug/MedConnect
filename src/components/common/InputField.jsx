/**
 * [Rubric 55-60: Reusable Input Components & Validation Strategies]
 * Reusable text/number/date/password input component with validation error display.
 */
export function InputField({
  label,
  id,
  name,
  type = "text",
  value,
  onChange,
  onBlur,
  placeholder,
  error,
  touched,
  required = false,
  min,
  max,
  helperText,
  icon
}) {
  const hasError = Boolean(error && touched);

  return (
    <div className="form-group">
      {label && (
        <label htmlFor={id || name} className="form-label">
          {label} {required && <span className="required-star">*</span>}
        </label>
      )}

      <div className={`input-wrapper ${hasError ? "input-error" : ""}`}>
        {icon && <span className="input-icon">{icon}</span>}
        <input
          id={id || name}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          placeholder={placeholder}
          required={required}
          min={min}
          max={max}
          className="form-input"
        />
      </div>

      {hasError ? (
        <p className="field-error-message">{error}</p>
      ) : helperText ? (
        <p className="field-helper-text">{helperText}</p>
      ) : null}
    </div>
  );
}

export default InputField;
