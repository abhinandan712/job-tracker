import React, { useState, useEffect } from 'react';
import { JobTrackerLayout } from '../../components/JobTrackerLayout';
import { useJobTrackerStore } from '../../store/jobTrackerStore';

export default function JTTest() {
  const { setTestChecklistPassed } = useJobTrackerStore();
  const [checklist, setChecklist] = useState<boolean[]>(Array(10).fill(false));

  const checklistItems = [
    'Job posting form accepts all required fields',
    'Match score calculation displays correctly',
    'Status dropdown updates job status',
    'Daily digest shows relevant jobs',
    'Filter by status works correctly',
    'Search functionality returns accurate results',
    'Job details display properly',
    'Delete job confirmation works',
    'Responsive design on mobile devices',
    'No console errors in browser',
  ];

  useEffect(() => {
    const allPassed = checklist.every(item => item);
    setTestChecklistPassed(allPassed);
  }, [checklist, setTestChecklistPassed]);

  const toggleItem = (index: number) => {
    const updated = [...checklist];
    updated[index] = !updated[index];
    setChecklist(updated);
  };

  const allPassed = checklist.every(item => item);

  return (
    <JobTrackerLayout stepNumber={7} stepTitle="Test" contextHeader="Step 7: Test the Application">
      <h1>07 — Test</h1>
      <p>Complete all test checklist items to mark this step as validated.</p>

      <div style={styles.checklistContainer}>
        <h2>Test Checklist (10 Items Required)</h2>
        {checklistItems.map((item, index) => (
          <div key={index} style={styles.checklistItem}>
            <label style={styles.checklistLabel}>
              <input
                type="checkbox"
                checked={checklist[index]}
                onChange={() => toggleItem(index)}
                style={styles.checkbox}
              />
              <span>{item}</span>
            </label>
          </div>
        ))}
        {allPassed && (
          <div style={styles.successBox}>
            ✓ All test items passed
          </div>
        )}
      </div>
    </JobTrackerLayout>
  );
}

const styles: Record<string, React.CSSProperties> = {
  checklistContainer: {
    marginTop: '24px',
    padding: '24px',
    background: '#f9f9f9',
    borderRadius: '8px',
    border: '1px solid #ddd',
  },
  checklistItem: {
    padding: '12px 0',
    borderBottom: '1px solid #eee',
  },
  checklistLabel: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    cursor: 'pointer',
    fontSize: '14px',
  },
  checkbox: {
    width: '18px',
    height: '18px',
    cursor: 'pointer',
  },
  successBox: {
    marginTop: '16px',
    padding: '12px',
    background: '#d4edda',
    color: '#155724',
    borderRadius: '4px',
    textAlign: 'center',
    fontWeight: 500,
  },
};
