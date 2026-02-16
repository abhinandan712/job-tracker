import { useNavigate } from 'react-router-dom';
import ResumePreview from '../components/ResumePreview';
import TemplateTabs from '../components/TemplateTabs';

export default function Preview() {
  const navigate = useNavigate();

  return (
    <div style={styles.container}>
      <nav style={styles.nav}>
        <button onClick={() => navigate('/builder')} style={styles.navBtn}>Builder</button>
        <button onClick={() => navigate('/preview')} style={styles.navBtn}>Preview</button>
        <button onClick={() => navigate('/proof')} style={styles.navBtn}>Proof</button>
      </nav>

      <div style={styles.content}>
        <div style={styles.templateContainer}>
          <TemplateTabs />
        </div>
        <ResumePreview />
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: { minHeight: '100vh', background: '#fafafa', fontFamily: 'system-ui, sans-serif' },
  nav: { display: 'flex', gap: '16px', padding: '16px 24px', background: 'white', borderBottom: '1px solid #ddd' },
  navBtn: { padding: '8px 16px', background: 'transparent', border: '1px solid #ddd', borderRadius: '4px', cursor: 'pointer', fontWeight: 500 },
  content: { padding: '40px 24px', maxWidth: '900px', margin: '0 auto' },
  templateContainer: { marginBottom: '24px', display: 'flex', justifyContent: 'center' },
};
