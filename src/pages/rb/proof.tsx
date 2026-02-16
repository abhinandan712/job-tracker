import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useBuildStore } from '../../store/buildStore';

export default function Proof() {
  const navigate = useNavigate();
  const { artifacts, lovableLink, githubLink, deployLink, setLovableLink, setGithubLink, setDeployLink } = useBuildStore();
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

  const getStepStatus = (stepNum: number) => {
    return artifacts[`rb_step_${stepNum}_artifact`]?.uploaded || false;
  };

  const allStepsComplete = steps.every((step) => getStepStatus(step.num));

  const handleCopySubmission = () => {
    const submission = `AI Resume Builder - Project 3 Submission

Lovable Link: ${lovableLink}
GitHub Link: ${githubLink}
Deploy Link: ${deployLink}

Step Completion:
${steps.map((s) => `${s.num}. ${s.name}: ${getStepStatus(s.num) ? '✓' : '✗'}`).join('\n')}

All Steps Complete: ${allStepsComplete ? 'YES' : 'NO'}`;

    navigator.clipboard.writeText(submission);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div style={styles.container}>
      <div style={styles.topBar}>
        <div style={styles.topLeft}>AI Resume Builder</div>
        <div style={styles.topCenter}>Project 3 — Proof of Completion</div>
        <div style={styles.topRight}>
          <span style={styles.badge}>{allStepsComplete ? '✓ Complete' : 'In Progress'}</span>
        </div>
      </div>

      <div style={styles.content}>
        <h1>Proof of Completion</h1>

        <div style={styles.section}>
          <h2>Step Status</h2>
          <div style={styles.stepGrid}>
            {steps.map((step) => (
              <div
                key={step.num}
                style={{
                  ...styles.stepCard,
                  ...(getStepStatus(step.num) ? styles.stepCardComplete : styles.stepCardIncomplete),
                }}
                onClick={() => navigate(`/rb/${step.route}`)}
              >
                <div style={styles.stepNum}>{step.num}</div>
                <div style={styles.stepName}>{step.name}</div>
                <div style={styles.stepStatus}>{getStepStatus(step.num) ? '✓' : '○'}</div>
              </div>
            ))}
          </div>
        </div>

        <div style={styles.section}>
          <h2>Submission Links</h2>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Lovable Link</label>
            <input
              type="url"
              value={lovableLink}
              onChange={(e) => setLovableLink(e.target.value)}
              placeholder="https://lovable.dev/projects/..."
              style={styles.input}
            />
          </div>
          <div style={styles.inputGroup}>
            <label style={styles.label}>GitHub Link</label>
            <input
              type="url"
              value={githubLink}
              onChange={(e) => setGithubLink(e.target.value)}
              placeholder="https://github.com/..."
              style={styles.input}
            />
          </div>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Deploy Link</label>
            <input
              type="url"
              value={deployLink}
              onChange={(e) => setDeployLink(e.target.value)}
              placeholder="https://..."
              style={styles.input}
            />
          </div>
        </div>

        <div style={styles.section}>
          <button
            onClick={handleCopySubmission}
            disabled={!allStepsComplete || !lovableLink || !githubLink || !deployLink}
            style={{
              ...styles.submitButton,
              ...(allStepsComplete && lovableLink && githubLink && deployLink
                ? {}
                : styles.submitButtonDisabled),
            }}
          >
            {copied ? '✓ Copied!' : 'Copy Final Submission'}
          </button>
        </div>
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: { minHeight: '100vh', fontFamily: 'system-ui, sans-serif', background: '#fafafa' },
  topBar: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 24px', background: '#1a1a1a', color: 'white' },
  topLeft: { fontWeight: 600 },
  topCenter: { fontSize: '14px', color: '#aaa' },
  topRight: {},
  badge: { padding: '4px 12px', background: '#333', borderRadius: '12px', fontSize: '12px' },
  content: { maxWidth: '1200px', margin: '0 auto', padding: '40px 24px' },
  section: { marginBottom: '48px' },
  stepGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '16px', marginTop: '16px' },
  stepCard: { padding: '20px', borderRadius: '8px', cursor: 'pointer', textAlign: 'center', transition: 'transform 0.2s' },
  stepCardComplete: { background: '#d4edda', border: '2px solid #28a745' },
  stepCardIncomplete: { background: 'white', border: '2px solid #ddd' },
  stepNum: { fontSize: '24px', fontWeight: 'bold', marginBottom: '8px' },
  stepName: { fontSize: '14px', fontWeight: 500 },
  stepStatus: { fontSize: '24px', marginTop: '8px' },
  inputGroup: { marginBottom: '20px' },
  label: { display: 'block', marginBottom: '8px', fontWeight: 500 },
  input: { width: '100%', padding: '12px', border: '1px solid #ddd', borderRadius: '4px', fontSize: '14px' },
  submitButton: { width: '100%', padding: '16px', background: '#0066cc', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 600, fontSize: '16px' },
  submitButtonDisabled: { background: '#ccc', cursor: 'not-allowed' },
};
