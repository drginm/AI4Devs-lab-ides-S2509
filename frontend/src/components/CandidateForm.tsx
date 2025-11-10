import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { trpc } from '../services/trpc';
import { candidateSchema, CandidateFormData } from '../utils/validation';
import { getErrorMessage, parseRestApiError, handleFetchError } from '../utils/errorHandler';
import { Input } from './Input';
import { Textarea } from './Textarea';
import { FileUpload } from './FileUpload';
import { Button } from './Button';
import styles from './CandidateForm.module.scss';

export const CandidateForm: React.FC = () => {
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [cvFile, setCvFile] = useState<File | null>(null);
  const utils = trpc.useUtils();

  const createCandidate = trpc.candidate.create.useMutation({
    onSuccess: () => {
      setSuccessMessage('Candidate added successfully!');
      setErrorMessage(null);
      reset();
      setCvFile(null);
      // Invalidate and refetch candidate list
      utils.candidate.getAll.invalidate();
      // Clear success message after 5 seconds
      setTimeout(() => setSuccessMessage(null), 5000);
    },
    onError: (error) => {
      setErrorMessage(getErrorMessage(error));
      setSuccessMessage(null);
    },
  });

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<CandidateFormData>({
    resolver: zodResolver(candidateSchema),
    mode: 'onBlur',
  });

  const onSubmit = async (data: CandidateFormData) => {
    try {
      setErrorMessage(null);
      setSuccessMessage(null);

      // If CV file is present, upload it first via REST API
      let cvFilePath: string | undefined;
      if (cvFile) {
        const formData = new FormData();
        formData.append('cv', cvFile);
        formData.append('firstName', data.firstName);
        formData.append('lastName', data.lastName);
        formData.append('email', data.email);
        formData.append('phone', data.phone);
        formData.append('address', data.address);
        formData.append('education', data.education);
        formData.append('workExperience', data.workExperience);

        const apiBaseUrl = process.env.REACT_APP_API_URL || 'http://localhost:3010';
        const response = await fetch(`${apiBaseUrl}/api/candidates`, {
          method: 'POST',
          body: formData,
        });

        if (!response.ok) {
          const errorMessage = await parseRestApiError(response);
          throw new Error(errorMessage);
        }

        const result = await response.json();
        setSuccessMessage('Candidate added successfully!');
        reset();
        setCvFile(null);
        // Invalidate and refetch candidate list
        utils.candidate.getAll.invalidate();
        setTimeout(() => setSuccessMessage(null), 5000);
        return;
      }

      // If no file, use tRPC
      await createCandidate.mutateAsync({
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        phone: data.phone,
        address: data.address,
        education: data.education,
        workExperience: data.workExperience,
      });
    } catch (error: unknown) {
      setErrorMessage(handleFetchError(error));
    }
  };

  return (
    <div className={styles.formContainer}>
      <h1 className={styles.title}>
        Add New Candidate
      </h1>

      {successMessage && (
        <div
          className={`${styles.alert} ${styles.success}`}
          role="alert"
        >
          {successMessage}
        </div>
      )}

      {errorMessage && (
        <div
          className={`${styles.alert} ${styles.error}`}
          role="alert"
        >
          {errorMessage}
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} noValidate className={styles.form}>
        <div className={styles.formGrid}>
          <Input
            label="First Name"
            type="text"
            required
            error={errors.firstName?.message}
            {...register('firstName')}
          />

          <Input
            label="Last Name"
            type="text"
            required
            error={errors.lastName?.message}
            {...register('lastName')}
          />
        </div>

        <Input
          label="Email"
          type="email"
          required
          error={errors.email?.message}
          {...register('email')}
        />

        <Input
          label="Phone"
          type="tel"
          required
          error={errors.phone?.message}
          {...register('phone')}
        />

        <Input
          label="Address"
          type="text"
          required
          error={errors.address?.message}
          {...register('address')}
        />

        <Textarea
          label="Education"
          rows={4}
          required
          error={errors.education?.message}
          {...register('education')}
        />

        <Textarea
          label="Work Experience"
          rows={4}
          required
          error={errors.workExperience?.message}
          {...register('workExperience')}
        />

        <FileUpload
          label="CV (PDF or DOCX)"
          accept=".pdf,.docx"
          onChange={(file) => setCvFile(file)}
          error={errors.cvFile?.message}
        />

        <div className={styles.formActions}>
          <Button
            type="button"
            variant="secondary"
            onClick={() => {
              reset();
              setCvFile(null);
              setErrorMessage(null);
              setSuccessMessage(null);
            }}
            disabled={isSubmitting}
          >
            Reset
          </Button>
          <Button type="submit" isLoading={isSubmitting}>
            Add Candidate
          </Button>
        </div>
      </form>
    </div>
  );
};

