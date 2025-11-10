import React from 'react';
import styles from './Textarea.module.scss';

interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  error?: string;
  required?: boolean;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(({
  label,
  error,
  required = false,
  id,
  className = '',
  ...props
}, ref) => {
  const textareaId = id || `textarea-${label.toLowerCase().replace(/\s+/g, '-')}`;

  return (
    <div className={styles.textareaContainer}>
      <label
        htmlFor={textareaId}
        className={styles.label}
      >
        {label}
        {required && <span className={styles.required} aria-label="required">*</span>}
      </label>
      <textarea
        ref={ref}
        id={textareaId}
        className={`${styles.textarea} ${error ? styles.error : ''} ${className}`}
        aria-invalid={error ? 'true' : 'false'}
        aria-describedby={error ? `${textareaId}-error` : undefined}
        required={required}
        {...props}
      />
      {error && (
        <p
          id={`${textareaId}-error`}
          className={styles.errorMessage}
          role="alert"
        >
          {error}
        </p>
      )}
    </div>
  );
});

Textarea.displayName = 'Textarea';

