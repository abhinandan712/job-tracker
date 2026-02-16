import { useResumeStore, TemplateType } from '../store/resumeStore';

export default function TemplateTabs() {
  const { template, setTemplate } = useResumeStore();

  const templates: { id: TemplateType; label: string }[] = [
    { id: 'classic', label: 'Classic' },
    { id: 'modern', label: 'Modern' },
    { id: 'minimal', label: 'Minimal' },
  ];

  return (
    <div style={styles.container}>
      <span style={styles.label}>Template:</span>
      <div style={styles.tabs}>
        {templates.map((t) => (
          <button
            key={t.id}
            onClick={() => setTemplate(t.id)}
            style={{
              ...styles.tab,
              ...(template === t.id ? styles.tabActive : {}),
            }}
          >
            {t.label}
          </button>
        ))}
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    marginBottom: '16px',
  },
  label: {
    fontSize: '14px',
    fontWeight: 500,
    color: '#666',
  },
  tabs: {
    display: 'flex',
    gap: '8px',
  },
  tab: {
    padding: '6px 16px',
    fontSize: '13px',
    background: 'white',
    border: '1px solid #ddd',
    borderRadius: '4px',
    cursor: 'pointer',
    fontWeight: 500,
    color: '#666',
  },
  tabActive: {
    background: '#1a1a1a',
    color: 'white',
    borderColor: '#1a1a1a',
  },
};
