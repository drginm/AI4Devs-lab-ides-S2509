import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/Button';
import { CandidateList } from '../components/CandidateList';
import styles from './Dashboard.module.scss';

export const Dashboard: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className={styles.dashboard}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h1 className={styles.title}>
            ATS Dashboard
          </h1>
          <p className={styles.subtitle}>
            Manage candidates and recruitment processes
          </p>
        </div>

        <div className={styles.actions}>
          <Button
            onClick={() => navigate('/add-candidate')}
            variant="primary"
          >
            Add New Candidate
          </Button>
        </div>

        <div className={styles.listSection}>
          <CandidateList />
        </div>
      </div>
    </div>
  );
};

