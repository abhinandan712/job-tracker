import React, { ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import { useJobTrackerStore } from '../store/jobTrackerStore';

interface JobTrackerLayoutProps {
  children: ReactNode;
  stepNumber: number;
  stepTitle: string;
  contextHeader: string;
}

export const JobTrackerLayout: React.FC<JobTrackerLayoutProps> = ({
  children,
  stepNumber,
  stepTitle,
  contextHeader,
}) => {
  const navigate = useNavigate();
  const { currentStep, artifacts, uploadArtifact } = useJobTrackerStore();
  const [file, setFile] = React.useState<File | null>(null);

  const isStepUnlocked = stepNumber <= currentStep;
  const artifactKey = `jt_step_${stepNumber}_artifact`;
  const hasArtifact = artifacts[artifactKey]?.uploaded;
  const canProceed = hasArtifact || stepNumber === 8;

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      setFile(e.target.files[0]);
      uploadArtifact(stepNumber, e.target.files[0].name);
    }
  };

  const handleNext = () => {
    if (canProceed && stepNumber < 8) {
      const routes = ['problem', 'market', 'architecture', 'hld', 'lld', 'build', 'test', 'ship'];
      navigate(`/jt/0${stepNumber + 1}-${routes[stepNumber]}`);
    } else if (stepNumber === 8 && canProceed) {
      navigate('/jt/proof');
    }
  };

  if (!isStepUnlocked) {
    return (
      <div style={styles.locked}>
        <h2>🔒 Step Locked</h2>
        <p>Complete previous steps to unlock.</p>
        <button onClick={() => navigate('/jt/01-problem')} style={styles.button}>Go to Current Step</button>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <div style={styles.topBar}>
        <div>Job Notification Tracker</div>
        <div style={styles.topCenter}>Project 1 — Step {stepNumber} of 8</div>
        <div><span style={styles.badge}>{hasArtifact ? '✓ Complete' : 'In Progress'}</span></div>
      </div>
      <div style={styles.contextHeader}>{contextHeader}</div>
      <div style={styles.mainContent}>
        <div style={styles.workspace}>{children}</div>
        <div style={styles.buildPanel}>
          <h3>Build Panel</h3>
          <div style={styles.section}>
            <label style={styles.label}>Upload Proof</label>
            <input type="file" onChange={handleFileUpload} accept="image/*" style={styles.fileInput} />
            {file && <div style={styles.fileName}>✓ {file.name}</div>}
          </div>
        </div>
      </div>
      <div style={styles.footer}>
        <button onClick={handleNext} disabled={!canProceed} style={{ ...styles.nextButton, ...(canProceed ? {} : styles.nextButtonDisabled) }}>
          {stepNumber === 8 ? 'Go to Proof →' : 'Next Step →'}
        </button>
      </div>
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  container: { display: 'flex', flexDirection: 'column', height: '100vh', fontFamily: 'system-ui, sans-serif' },
  topBar: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 24px', background: '#1a1a1a', color: 'white' },
  topCenter: { fontSize: '14px', color: '#aaa' },
  badge: { padding: '4px 12px', background: '#333', borderRadius: '12px', fontSize: '12px' },
  contextHeader: { padding: '16px 24px', background: '#f5f5f5', borderBottom: '1px solid #ddd', fontWeight: 500 },
  mainContent: { display: 'flex', flex: 1, overflow: 'hidden' },
  workspace: { flex: '0 0 70%', padding: '24px', overflowY: 'auto', background: 'white' },
  buildPanel: { flex: '0 0 30%', padding: '24px', background: '#fafafa', borderLeft: '1px solid #ddd', overflowY: 'auto' },
  section: { marginBottom: '24px' },
  label: { display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 },
  fileInput: { width: '100%', padding: '8px', fontSize: '13px' },
  fileName: { marginTop: '8px', fontSize: '13px', color: '#28a745' },
  footer: { padding: '16px 24px', background: '#f5f5f5', borderTop: '1px solid #ddd', textAlign: 'right' },
  nextButton: { padding: '12px 32px', background: '#0066cc', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 600 },
  nextButtonDisabled: { background: '#ccc', cursor: 'not-allowed' },
  locked: { padding: '40px', textAlign: 'center' },
  button: { padding: '12px 24px', background: '#0066cc', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', marginTop: '16px' },
};
