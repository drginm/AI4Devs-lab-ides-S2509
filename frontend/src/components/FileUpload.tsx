import React, { useRef, useState } from 'react';
import styles from './FileUpload.module.scss';

interface FileUploadProps {
  label: string;
  accept?: string;
  onChange: (file: File | null) => void;
  error?: string;
  required?: boolean;
}

export const FileUpload: React.FC<FileUploadProps> = ({
  label,
  accept = '.pdf,.docx',
  onChange,
  error,
  required = false,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [dragActive, setDragActive] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      if (validateFile(file)) {
        setFileName(file.name);
        onChange(file);
      }
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      if (validateFile(file)) {
        setFileName(file.name);
        onChange(file);
      }
    }
  };

  const validateFile = (file: File): boolean => {
    const allowedTypes = [
      'application/pdf',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    ];
    const allowedExtensions = ['.pdf', '.docx'];
    const fileExtension = file.name
      .substring(file.name.lastIndexOf('.'))
      .toLowerCase();

    if (
      allowedTypes.includes(file.type) ||
      allowedExtensions.includes(fileExtension)
    ) {
      return true;
    }
    alert('Only PDF and DOCX files are allowed.');
    return false;
  };

  const handleButtonClick = () => {
    fileInputRef.current?.click();
  };

  const handleRemove = () => {
    setFileName(null);
    onChange(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const fileUploadId = `file-upload-${label.toLowerCase().replace(/\s+/g, '-')}`;

  return (
    <div className={styles.fileUploadContainer}>
      <label
        htmlFor={fileUploadId}
        className={styles.label}
      >
        {label}
        {required && <span className={styles.required} aria-label="required">*</span>}
      </label>
      <div
        className={`${styles.uploadArea} ${
          dragActive
            ? styles.dragActive
            : error
            ? styles.error
            : ''
        }`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        role="button"
        tabIndex={0}
        aria-label="File upload area"
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleButtonClick();
          }
        }}
      >
        <input
          ref={fileInputRef}
          id={fileUploadId}
          type="file"
          accept={accept}
          onChange={handleChange}
          className={styles.hiddenInput}
          aria-invalid={error ? 'true' : 'false'}
          aria-describedby={error ? `${fileUploadId}-error` : undefined}
          required={required}
        />
        {fileName ? (
          <div className={styles.fileInfo}>
            <p className={styles.fileName}>{fileName}</p>
            <button
              type="button"
              onClick={handleRemove}
              className={styles.removeButton}
            >
              Remove file
            </button>
          </div>
        ) : (
          <div className={styles.fileInfo}>
            <p className={styles.uploadText}>
              Drag and drop your CV here, or
            </p>
            <button
              type="button"
              onClick={handleButtonClick}
              className={styles.browseButton}
            >
              browse files
            </button>
            <p className={styles.fileHint}>PDF or DOCX only (max 10MB)</p>
          </div>
        )}
      </div>
      {error && (
        <p
          id={`${fileUploadId}-error`}
          className={styles.errorMessage}
          role="alert"
        >
          {error}
        </p>
      )}
    </div>
  );
};

