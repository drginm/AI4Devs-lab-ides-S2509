import React from 'react';
import { trpc } from '../services/trpc';
import { getErrorMessage } from '../utils/errorHandler';
import styles from './CandidateList.module.scss';

export const CandidateList: React.FC = () => {
  const { data: candidates, isLoading, error } = trpc.candidate.getAll.useQuery();

  if (isLoading) {
    return (
      <div className={styles.listContainer}>
        <div className={styles.loading}>Loading candidates...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className={styles.listContainer}>
        <div className={styles.error}>
          {getErrorMessage(error)}
        </div>
      </div>
    );
  }

  if (!candidates || candidates.length === 0) {
    return (
      <div className={styles.listContainer}>
        <div className={styles.empty}>
          No candidates found. Add your first candidate to get started.
        </div>
      </div>
    );
  }

  const formatDate = (date: Date | string) => {
    const d = typeof date === 'string' ? new Date(date) : date;
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(d);
  };

  return (
    <div className={styles.listContainer}>
      <h2 className={styles.title}>Candidates ({candidates.length})</h2>
      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Date Added</th>
            </tr>
          </thead>
          <tbody>
            {candidates.map((candidate) => (
              <tr key={candidate.id}>
                <td>
                  <div className={styles.nameCell}>
                    {candidate.firstName} {candidate.lastName}
                  </div>
                </td>
                <td>{candidate.email}</td>
                <td>{candidate.phone}</td>
                <td>{formatDate(candidate.createdAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

