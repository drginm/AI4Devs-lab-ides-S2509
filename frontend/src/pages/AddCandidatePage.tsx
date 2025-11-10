import React from 'react';
import { useNavigate } from 'react-router-dom';
import { CandidateForm } from '../components/CandidateForm';
import { Button } from '../components/Button';
import styles from './AddCandidatePage.module.scss';

export const AddCandidatePage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className={styles.page}>
      <div className={styles.backButton}>
        <Button
          variant="secondary"
          onClick={() => navigate('/')}
        >
          ← Back to Dashboard
        </Button>
      </div>
      <CandidateForm />
    </div>
  );
};

