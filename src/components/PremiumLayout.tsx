import React, { ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import { useBuildStore } from '../store/buildStore';

interface PremiumLayoutProps {
  children: ReactNode;
  stepNumber: number;
  stepTitle: string;
  contextHeader: string;
  buildPanelContent: string;
}

export const PremiumLayout: React.FC<PremiumLayoutProps> = ({
  children,
  stepNumber,
  stepTitle,
  contextHeader,
  buildPanelContent,
}) => {
  const navigate = useNavigate();
  const { currentStep, artifacts, uploadArtifact } = useBuildStore();
  const [copied, setCopied] = React.useState(false);
  const [buildStatus, setBuildStatus] = React.useState<'idle' | 'worked' | 'error'>('idle');
  const [file, setFile] = React.useState<File | null>(null);

  const isStepUnlocked = stepNumber <= currentStep;
  const artifactKey = `rb_step_${stepNumber}_artifact`;
  const hasArtifact = artifacts[artifactKey]?.uploaded;
  const canProceed = hasArtifact || stepNumber === 8;

  const handleCopy = () => {
    navigator.clipboard.writeText(buildPanelContent);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      setFile(e.target.files[0]);
      uploadArtifact(stepNumber, e.target.files[0].name);
    }
  };

  const handleNext = () => {
    if (canProceed && stepNumber < 8) {
      navigate(`/rb/0${stepNumber + 1}-${getStepRoute(stepNumber + 1)}`);
    } else if (stepNumber === 8 && canProceed) {
      navigate('/rb/proof');
    }
  };

  const getStepRoute = (num: number) => {
    const routes = ['problem', 'market', 'architecture', 'hld', 'lld', 'build', 'test', 'ship'];
    return routes[num - 1];
  };

  if (!isStepUnlocked) {
    return (
      <div style={{ padding: '40px', textAlign: 'center' }}>
        <h2>🔒 Step Locked</h2>
        <p>Complete previous steps to unlock this step.</p>
        <button onClick={() => navigate('/rb/01-problem')} style={styles.button}>
          Go to Current Step
        </button>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <div style={styles.topBar}>
        <div style={styles.topLeft}>AI Resume Builder</div>
        <div style={styles.topCenter}>Project 3 — Step {stepNumber} of 8</div>
        <div style={styles.topRight}>
          <span style={styles.badge}>{hasArtifact ? '✓ Complete' : 'In Progress'}</span>
        </div>
      </div>

      <div style={styles.contextHeader}>{contextHeader}</div>

      <div style={styles.mainContent}>
        <div style={styles.workspace}>{children}</div>

        <div style={styles.buildPanel}>
          <h3 style={styles.panelTitle}>Build Panel</h3>
          
          <div style={styles.section}>
            <label style={styles.label}>Copy This Into Lovable</label>
            <textarea
              readOnly
              value={buildPanelContent}
              style={styles.textarea}
            />
            <button onClick={handleCopy} style={styles.button}>
              {copied ? '✓ Copied!' : 'Copy'}
            </button>
          </div>

          <div style={styles.section}>
            <button style={styles.buttonSecondary}>Build in Lovable →</button>
          </div>

          <div style={styles.section}>
            <label style={styles.label}>Upload Proof</label>
            <div style={styles.statusButtons}>
              <button
                onClick={() => setBuildStatus('worked')}
                style={{
                  ...styles.statusButton,
                  ...(buildStatus === 'worked' ? styles.statusButtonActive : {}),
                }}
              >
                It Worked
              </button>
              <button
                onClick={() => setBuildStatus('error')}
                style={{
                  ...styles.statusButton,
                  ...(buildStatus === 'error' ? styles.statusButtonActive : {}),
                }}
              >
                Error
              </button>
            </div>
            <input
              type="file"
              onChange={handleFileUpload}
              accept="image/*"
              style={styles.fileInput}
            />
            {file && <div style={styles.fileName}>✓ {file.name}</div>}
          </div>
        </div>
      </div>

      <div style={styles.footer}>
        <button
          onClick={handleNext}
          disabled={!canProceed}
          style={{
            ...styles.nextButton,
            ...(canProceed ? {} : styles.nextButtonDisabled),
          }}
        >
          {stepNumber === 8 ? 'Go to Proof →' : 'Next Step →'}
        </button>
      </div>
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  container: { display: 'flex', flexDirection: 'column', height: '100vh', fontFamily: 'system-ui, sans-serif' },
  topBar: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 24px', background: '#1a1a1a', color: 'white' },
  topLeft: { fontWeight: 600 },
  topCenter: { fontSize: '14px', color: '#aaa' },
  topRight: {},
  badge: { padding: '4px 12px', background: '#333', borderRadius: '12px', fontSize: '12px' },
  contextHeader: { padding: '16px 24px', background: '#f5f5f5', borderBottom: '1px solid #ddd', fontWeight: 500 },
  mainContent: { display: 'flex', flex: 1, overflow: 'hidden' },
  workspace: { flex: '0 0 70%', padding: '24px', overflowY: 'auto', background: 'white' },
  buildPanel: { flex: '0 0 30%', padding: '24px', background: '#fafafa', borderLeft: '1px solid #ddd', overflowY: 'auto' },
  panelTitle: { marginTop: 0, marginBottom: '20px', fontSize: '18px' },
  section: { marginBottom: '24px' },
  label: { display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 },
  textarea: { width: '100%', height: '120px', padding: '8px', border: '1px solid #ddd', borderRadius: '4px', fontSize: '13px', fontFamily: 'monospace', resize: 'vertical' },
  button: { width: '100%', padding: '10px', background: '#0066cc', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 500, marginTop: '8px' },
  buttonSecondary: { width: '100%', padding: '10px', background: '#28a745', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 500 },
  statusButtons: { display: 'flex', gap: '8px', marginBottom: '12px' },
  statusButton: { flex: 1, padding: '8px', background: 'white', border: '1px solid #ddd', borderRadius: '4px', cursor: 'pointer' },
  statusButtonActive: { background: '#0066cc', color: 'white', borderColor: '#0066cc' },
  fileInput: { width: '100%', padding: '8px', fontSize: '13px' },
  fileName: { marginTop: '8px', fontSize: '13px', color: '#28a745' },
  footer: { padding: '16px 24px', background: '#f5f5f5', borderTop: '1px solid #ddd', textAlign: 'right' },
  nextButton: { padding: '12px 32px', background: '#0066cc', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 600, fontSize: '14px' },
  nextButtonDisabled: { background: '#ccc', cursor: 'not-allowed' },
};
