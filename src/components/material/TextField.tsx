import React, { useState } from 'react';
import Icon from './Icon';

export interface TextFieldProps {
  label: string;
  name: string;
  value?: string;
  defaultValue?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  placeholder?: string;
  helperText?: string;
  error?: string;
  disabled?: boolean;
  required?: boolean;
  type?: string;
  multiline?: boolean;
  rows?: number;
  leadingIcon?: string;
  trailingIcon?: string;
  className?: string;
}

export const TextField: React.FC<TextFieldProps> = ({
  label,
  name,
  value,
  defaultValue,
  onChange,
  placeholder,
  helperText,
  error,
  disabled = false,
  required = false,
  type = 'text',
  multiline = false,
  rows = 4,
  leadingIcon,
  trailingIcon,
  className = '',
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const [internalValue, setInternalValue] = useState(defaultValue || '');

  const currentValue = value !== undefined ? value : internalValue;
  const isFilled = currentValue.length > 0;
  const hasError = Boolean(error);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    if (value === undefined) {
      setInternalValue(e.target.value);
    }
    onChange?.(e);
  };

  return (
    <div className={`relative flex flex-col mb-4 ${className}`}>
      <div
        className={`
          relative flex items-center rounded-lg border transition-all duration-200
          bg-[var(--md-sys-color-surface)]
          ${disabled ? 'opacity-38 border-[var(--md-sys-color-outline)]/20' : ''}
          ${
            hasError
              ? 'border-[var(--md-sys-color-error)] ring-1 ring-[var(--md-sys-color-error)]'
              : isFocused
              ? 'border-[var(--md-sys-color-primary)] ring-1 ring-[var(--md-sys-color-primary)]'
              : 'border-[var(--md-sys-color-outline)] hover:border-[var(--md-sys-color-on-surface)]'
          }
        `.trim()}
      >
        {leadingIcon && (
          <div className="pl-3.5 text-[var(--md-sys-color-on-surface-variant)] flex items-center justify-center">
            <Icon name={leadingIcon} size={20} />
          </div>
        )}

        <div className="relative flex-1">
          {multiline ? (
            <textarea
              id={name}
              name={name}
              value={currentValue}
              onChange={handleChange}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              disabled={disabled}
              required={required}
              rows={rows}
              placeholder={isFocused ? placeholder : ''}
              className="w-full pt-6 pb-2 px-3.5 bg-transparent border-0 outline-none typescale-body-large text-[var(--md-sys-color-on-surface)] placeholder:text-[var(--md-sys-color-on-surface-variant)]/50 resize-y"
            />
          ) : (
            <input
              id={name}
              name={name}
              type={type}
              value={currentValue}
              onChange={handleChange}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              disabled={disabled}
              required={required}
              placeholder={isFocused ? placeholder : ''}
              className="w-full h-14 pt-4 pb-1 px-3.5 bg-transparent border-0 outline-none typescale-body-large text-[var(--md-sys-color-on-surface)] placeholder:text-[var(--md-sys-color-on-surface-variant)]/50"
            />
          )}

          <label
            htmlFor={name}
            className={`
              absolute left-3.5 pointer-events-none transition-all duration-200
              ${
                isFocused || isFilled
                  ? 'top-1.5 typescale-label-small ' +
                    (hasError
                      ? 'text-[var(--md-sys-color-error)]'
                      : isFocused
                      ? 'text-[var(--md-sys-color-primary)]'
                      : 'text-[var(--md-sys-color-on-surface-variant)]')
                  : 'top-4 typescale-body-large text-[var(--md-sys-color-on-surface-variant)]'
              }
            `.trim()}
          >
            {label}
            {required && ' *'}
          </label>
        </div>

        {trailingIcon && (
          <div className="pr-3.5 text-[var(--md-sys-color-on-surface-variant)] flex items-center justify-center">
            <Icon name={trailingIcon} size={20} />
          </div>
        )}
      </div>

      {(helperText || error) && (
        <span
          className={`
            typescale-body-small px-3.5 pt-1
            ${hasError ? 'text-[var(--md-sys-color-error)]' : 'text-[var(--md-sys-color-on-surface-variant)]'}
          `.trim()}
        >
          {error || helperText}
        </span>
      )}
    </div>
  );
};

export default TextField;
