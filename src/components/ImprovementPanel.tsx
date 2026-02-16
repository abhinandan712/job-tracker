import { useResumeStore } from '../store/resumeStore';
import { getTopImprovements } from '../utils/improvements';

export default function ImprovementPanel() {
  const { resume } = useResumeStore();
  const improvements = getTopImprovements(resume);

  if (improvements.length === 0) {
    return null;
  }

  return (
    <div style={styles.panel}>
      <h4 style={styles.title}>Top 3 Improvements</h4>
      <ul style={styles.list}>
        {improvements.map((improvement, i) => (
          <li key={i} style={styles.item}>
            {improvement}
          </li>
        ))}
      </ul>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  panel: {
    marginTop: '16px',
    paddingTop: '16px',
    borderTop: '1px solid #eee',
  },
  title: {
    fontSize: '14px',
    fontWeight: 600,
    marginBottom: '12px',
    color: '#1a1a1a',
  },
  list: {
    margin: 0,
    paddingLeft: '20px',
  },
  item: {
    fontSize: '13px',
    color: '#666',
    marginBottom: '8px',
    lineHeight: 1.5,
  },
};
