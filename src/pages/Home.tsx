import { useNavigate } from 'react-router-dom';

export default function Home() {
  const navigate = useNavigate();

  return (
    <div style={styles.container}>
      <div style={styles.content}>
        <h1 style={styles.headline}>Build a Resume That Gets Read.</h1>
        <p style={styles.subtext}>
          Create a professional, ATS-optimized resume in minutes.
        </p>
        <button style={styles.cta} onClick={() => navigate('/builder')}>
          Start Building
        </button>
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '100vh',
    background: '#fafafa',
    fontFamily: 'system-ui, sans-serif',
  },
  content: {
    textAlign: 'center',
    maxWidth: '600px',
    padding: '40px',
  },
  headline: {
    fontSize: '48px',
    fontWeight: 600,
    marginBottom: '16px',
    color: '#1a1a1a',
    lineHeight: 1.2,
  },
  subtext: {
    fontSize: '18px',
    color: '#666',
    marginBottom: '32px',
  },
  cta: {
    padding: '16px 48px',
    fontSize: '16px',
    fontWeight: 600,
    background: '#1a1a1a',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
  },
};
