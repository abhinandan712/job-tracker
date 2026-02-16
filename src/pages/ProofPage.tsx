import { useNavigate } from 'react-router-dom';

export default function ProofPage() {
  const navigate = useNavigate();

  return (
    <div style={styles.container}>
      <nav style={styles.nav}>
        <button onClick={() => navigate('/builder')} style={styles.navBtn}>Builder</button>
        <button onClick={() => navigate('/preview')} style={styles.navBtn}>Preview</button>
        <button onClick={() => navigate('/proof')} style={styles.navBtn}>Proof</button>
      </nav>

      <div style={styles.content}>
        <h1 style={styles.title}>Proof of Completion</h1>
        <p style={styles.text}>Artifacts and submission details will appear here.</p>
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: { minHeight: '100vh', background: '#fafafa', fontFamily: 'system-ui, sans-serif' },
  nav: { display: 'flex', gap: '16px', padding: '16px 24px', background: 'white', borderBottom: '1px solid #ddd' },
  navBtn: { padding: '8px 16px', background: 'transparent', border: '1px solid #ddd', borderRadius: '4px', cursor: 'pointer', fontWeight: 500 },
  content: { padding: '40px 24px', maxWidth: '900px', margin: '0 auto' },
  title: { fontSize: '32px', fontWeight: 600, marginBottom: '16px' },
  text: { fontSize: '16px', color: '#666' },
};
