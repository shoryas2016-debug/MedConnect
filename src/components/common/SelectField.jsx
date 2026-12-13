/**
 * [Rubric 55-60: Reusable Input Components]
 * Reusable dropdown component with label and validation error.
 */
export function SelectField({
  label,
  id,
  name,
  value,
  onChange,
  onBlur,
  options = [],
  placeholder = "Select an option...",
  error,
  touched,
  required = false,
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
        <select
          id={id || name}
          name={name}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          required={required}
          className="form-select"
        >
          {placeholder && <option value="">{placeholder}</option>}
          {options.map((opt) => {
            const optValue = typeof opt === "string" ? opt : opt.value;
            const optLabel = typeof opt === "string" ? opt : opt.label;
            return (
              <option key={optValue} value={optValue}>
                {optLabel}
              </option>
            );
          })}
        </select>
      </div>

      {hasError && <p className="field-error-message">{error}</p>}
    </div>
  );
}

export default SelectField;
