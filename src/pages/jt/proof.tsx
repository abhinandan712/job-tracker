import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useJobTrackerStore } from '../../store/jobTrackerStore';

export default function JTProof() {
  const navigate = useNavigate();
  const {
    artifacts,
    lovableLink,
    githubLink,
    deployLink,
    testChecklistPassed,
    setLovableLink,
    setGithubLink,
    setDeployLink,
  } = useJobTrackerStore();

  const [copied, setCopied] = useState(false);

  const steps = [
    { num: 1, name: 'Problem', route: '01-problem' },
    { num: 2, name: 'Market', route: '02-market' },
    { num: 3, name: 'Architecture', route: '03-architecture' },
    { num: 4, name: 'HLD', route: '04-hld' },
    { num: 5, name: 'LLD', route: '05-lld' },
    { num: 6, name: 'Build', route: '06-build' },
    { num: 7, name: 'Test', route: '07-test' },
    { num: 8, name: 'Ship', route: '08-ship' },
  ];

  /* 
    Logic for Validation:
    - Steps 1-7: Require an artifact (enforced by JobTrackerLayout before proceeding).
    - Step 7: Also requires testChecklistPassed (checked separately).
    - Step 8: Completed when the project is fully Shipped (all links + checklist + steps 1-7).
  */

  const isValidUrl = (url: string) => {
    try {
      if (!url.startsWith('http://') && !url.startsWith('https://')) return false;
      new URL(url);
      return true;
    } catch {
      return false;
    }
  };

  // Relaxed validation for the first field to allow "Cursor" (text) or a URL
  const isSourceValid = (source: string) => {
    return source && source.trim().length > 0;
  };

  const allLinksValid =
    isSourceValid(lovableLink) &&
    githubLink && isValidUrl(githubLink) &&
    deployLink && isValidUrl(deployLink);

  const steps1to7Complete = steps.slice(0, 7).every(s => artifacts[`jt_step_${s.num}_artifact`]?.uploaded);

  // Is the project ready to be marked as "Shipped"?
  const isShipped = steps1to7Complete && testChecklistPassed && allLinksValid;

  const getStepStatus = (stepNum: number) => {
    if (stepNum === 8) return isShipped;
    return artifacts[`jt_step_${stepNum}_artifact`]?.uploaded || false;
  };

  const getStatusBadge = () => {
    if (isShipped) return { text: 'Shipped', color: '#10B981', bg: '#D1FAE5', border: '#10B981' };
    if (steps1to7Complete || lovableLink || githubLink || deployLink) return { text: 'In Progress', color: '#F59E0B', bg: '#FEF3C7', border: '#F59E0B' };
    return { text: 'Not Started', color: '#6B7280', bg: '#F3F4F6', border: '#D1D5DB' };
  };

  const status = getStatusBadge();

  const handleCopySubmission = () => {
    const submission = `Job Notification Tracker — Final Submission

Project Source / Tool:
${lovableLink}

GitHub Repository:
${githubLink}

Live Deployment:
${deployLink}

Core Features:
- Intelligent match scoring
- Daily digest simulation
- Status tracking
- Test checklist enforced`;

    navigator.clipboard.writeText(submission);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div style={styles.container}>
      {/* Top Navigation Bar */}
      <div style={styles.topBar}>
        <div style={styles.brand}>Job Notification Tracker</div>
        <div style={styles.topCenter}>Project 1 — Proof of Completion</div>
        <div>
          <span style={{
            ...styles.badge,
            color: status.color,
            backgroundColor: status.bg,
            border: `1px solid ${status.border}`
          }}>
            {status.text}
          </span>
        </div>
      </div>

      <div style={styles.content}>
        <h1 style={styles.header}>Proof of Completion</h1>

        {isShipped && (
          <div style={styles.successMessage}>
            Project 1 Shipped Successfully.
          </div>
        )}

        {/* Section A: Step Summary */}
        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>A) Step Completion Summary</h2>
          <div style={styles.stepGrid}>
            {steps.map((step) => {
              const isComplete = getStepStatus(step.num);
              return (
                <div
                  key={step.num}
                  style={{
                    ...styles.stepCard,
                    ...(isComplete ? styles.stepCardComplete : styles.stepCardIncomplete),
                  }}
                  onClick={() => navigate(`/jt/${step.route}`)}
                >
                  <div style={styles.stepNum}>{step.num}</div>
                  <div style={styles.stepName}>{step.name}</div>
                  <div style={{
                    ...styles.stepStatus,
                    color: isComplete ? '#047857' : '#6B7280'
                  }}>
                    {isComplete ? 'Completed' : 'Pending'}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Section B: Artifact Collection */}
        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>B) Artifact Collection Inputs</h2>
          <div style={styles.inputGrid}>
            <div style={styles.inputGroup}>
              <label style={styles.label}>Creation Tool / Project Context <span style={styles.required}>*</span></label>
              <input
                type="text"
                value={lovableLink}
                onChange={(e) => setLovableLink(e.target.value)}
                placeholder="e.g. 'Built with Cursor' or Chat Link"
                style={{
                  ...styles.input,
                  ...(lovableLink && !isSourceValid(lovableLink) ? styles.inputError : {}),
                }}
              />
              {/* No error message needed for text unless empty, handled by validation box */}
            </div>

            <div style={styles.inputGroup}>
              <label style={styles.label}>GitHub Repository Link <span style={styles.required}>*</span></label>
              <input
                type="url"
                value={githubLink}
                onChange={(e) => setGithubLink(e.target.value)}
                placeholder="https://github.com/..."
                style={{
                  ...styles.input,
                  ...(githubLink && !isValidUrl(githubLink) ? styles.inputError : {}),
                }}
              />
              {githubLink && !isValidUrl(githubLink) && <div style={styles.error}>Invalid URL format</div>}
            </div>

            <div style={styles.inputGroup}>
              <label style={styles.label}>Deployed URL <span style={styles.required}>*</span></label>
              <input
                type="url"
                value={deployLink}
                onChange={(e) => setDeployLink(e.target.value)}
                placeholder="https://..."
                style={{
                  ...styles.input,
                  ...(deployLink && !isValidUrl(deployLink) ? styles.inputError : {}),
                }}
              />
              {deployLink && !isValidUrl(deployLink) && <div style={styles.error}>Invalid URL format</div>}
            </div>
          </div>
        </div>

        {/* Ship Validation Rules */}
        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>Ship Validation Rule</h2>
          <div style={styles.validationBox}>
            <ValidationItem label="All 7 previous steps completed & artifacts uploaded" isValid={!!steps1to7Complete} />
            <ValidationItem label="All 3 inputs provided & valid" isValid={!!allLinksValid} />
            <ValidationItem label="All 10 test checklist items passed (Step 7)" isValid={!!testChecklistPassed} />
          </div>
        </div>

        {/* Final Action */}
        <div style={styles.section}>
          <button
            onClick={handleCopySubmission}
            disabled={!isShipped}
            style={{
              ...styles.submitButton,
              ...(isShipped ? {} : styles.submitButtonDisabled),
            }}
          >
            {copied ? '✓ Copied!' : 'Copy Final Submission'}
          </button>
        </div>
      </div>
    </div>
  );
}

const ValidationItem = ({ label, isValid }: { label: string; isValid: boolean }) => (
  <div style={styles.validationItem}>
    <div style={{
      ...styles.validationIcon,
      background: isValid ? '#10B981' : '#E5E7EB',
      color: isValid ? 'white' : '#9CA3AF'
    }}>
      {isValid ? '✓' : '○'}
    </div>
    <span style={{ color: isValid ? '#374151' : '#9CA3AF' }}>{label}</span>
  </div>
);

const styles: Record<string, React.CSSProperties> = {
  container: {
    minHeight: '100vh',
    fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
    background: '#F9FAFB',
    color: '#111827'
  },
  topBar: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '16px 32px',
    background: '#111827',
    color: 'white',
    boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
  },
  brand: { fontWeight: 600, fontSize: '18px', letterSpacing: '-0.025em' },
  topCenter: { fontSize: '14px', color: '#9CA3AF' },
  badge: {
    padding: '4px 12px',
    borderRadius: '9999px',
    fontSize: '12px',
    fontWeight: 600,
    textTransform: 'uppercase',
    letterSpacing: '0.05em'
  },
  content: { maxWidth: '1000px', margin: '0 auto', padding: '48px 24px' },
  header: { fontSize: '30px', fontWeight: 800, marginBottom: '32px', color: '#111827', letterSpacing: '-0.025em' },
  successMessage: {
    padding: '16px 24px',
    background: '#ECFDF5',
    color: '#065F46',
    borderRadius: '8px',
    marginBottom: '32px',
    textAlign: 'center',
    fontSize: '16px',
    fontWeight: 500,
    border: '1px solid #A7F3D0'
  },
  section: { marginBottom: '48px' },
  sectionTitle: { fontSize: '18px', fontWeight: 600, marginBottom: '24px', color: '#374151' },
  stepGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
    gap: '20px'
  },
  stepCard: {
    padding: '24px',
    borderRadius: '12px',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    textAlign: 'center',
    boxShadow: '0 1px 2px rgba(0,0,0,0.05)'
  },
  stepCardComplete: {
    background: 'white',
    border: '2px solid #10B981',
  },
  stepCardIncomplete: {
    background: 'white',
    border: '1px solid #E5E7EB',
    opacity: 0.8
  },
  stepNum: {
    fontSize: '24px',
    fontWeight: '800',
    marginBottom: '8px',
    color: '#111827'
  },
  stepName: { fontSize: '14px', fontWeight: 500, marginBottom: '4px', color: '#4B5563' },
  stepStatus: { fontSize: '12px', fontWeight: 600 },
  inputGrid: { display: 'grid', gap: '20px' },
  inputGroup: { display: 'flex', flexDirection: 'column', gap: '8px' },
  label: { fontSize: '14px', fontWeight: 500, color: '#374151' },
  required: { color: '#EF4444' },
  input: {
    width: '100%',
    padding: '12px 16px',
    border: '1px solid #D1D5DB',
    borderRadius: '8px',
    fontSize: '14px',
    transition: 'border-color 0.15s ease-in-out',
    outline: 'none'
  },
  inputError: { borderColor: '#EF4444', background: '#FEF2F2' },
  error: { color: '#EF4444', fontSize: '12px' },
  validationBox: {
    background: 'white',
    padding: '8px 0',
    borderRadius: '12px',
    border: '1px solid #E5E7EB',
    overflow: 'hidden'
  },
  validationItem: {
    padding: '16px 24px',
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    borderBottom: '1px solid #F3F4F6'
  },
  validationIcon: {
    width: '24px',
    height: '24px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '14px',
    fontWeight: 'bold'
  },
  submitButton: {
    width: '100%',
    padding: '18px',
    background: '#2563EB',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: 600,
    fontSize: '16px',
    transition: 'background 0.2s',
    marginTop: '16px'
  },
  submitButtonDisabled: {
    background: '#9CA3AF',
    cursor: 'not-allowed',
    opacity: 0.7
  },
};
