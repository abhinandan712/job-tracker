import { useResumeStore } from '../store/resumeStore';
import { calculateATSScore } from '../utils/atsScoring';
import ImprovementPanel from './ImprovementPanel';

export default function ATSScorePanel() {
  const { resume } = useResumeStore();
  const { score, suggestions } = calculateATSScore(resume);

  const getScoreColor = (s: number) => {
    if (s >= 80) return '#28a745';
    if (s >= 60) return '#ffc107';
    return '#dc3545';
  };

  return (
    <div style={styles.panel}>
      <h3 style={styles.title}>ATS Readiness Score</h3>
      
      <div style={styles.scoreContainer}>
        <div style={styles.meterBg}>
          <div
            style={{
              ...styles.meterFill,
              width: `${score}%`,
              background: getScoreColor(score),
            }}
          />
        </div>
        <div style={styles.scoreText}>{score}/100</div>
      </div>

      {suggestions.length > 0 && (
        <div style={styles.suggestions}>
          <h4 style={styles.suggestionsTitle}>Suggestions:</h4>
          <ul style={styles.suggestionsList}>
            {suggestions.map((s, i) => (
              <li key={i} style={styles.suggestionItem}>{s}</li>
            ))}
          </ul>
        </div>
      )}

      <ImprovementPanel />
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  panel: {
    background: 'white',
    padding: '24px',
    borderRadius: '8px',
    marginBottom: '16px',
    border: '1px solid #ddd',
  },
  title: {
    fontSize: '16px',
    fontWeight: 600,
    marginBottom: '16px',
    color: '#1a1a1a',
  },
  scoreContainer: {
    marginBottom: '16px',
  },
  meterBg: {
    width: '100%',
    height: '24px',
    background: '#f0f0f0',
    borderRadius: '12px',
    overflow: 'hidden',
    marginBottom: '8px',
  },
  meterFill: {
    height: '100%',
    transition: 'width 0.3s ease, background 0.3s ease',
    borderRadius: '12px',
  },
  scoreText: {
    fontSize: '24px',
    fontWeight: 700,
    textAlign: 'center',
    color: '#1a1a1a',
  },
  suggestions: {
    marginTop: '16px',
    paddingTop: '16px',
    borderTop: '1px solid #eee',
  },
  suggestionsTitle: {
    fontSize: '14px',
    fontWeight: 600,
    marginBottom: '8px',
    color: '#666',
  },
  suggestionsList: {
    margin: 0,
    paddingLeft: '20px',
  },
  suggestionItem: {
    fontSize: '13px',
    color: '#666',
    marginBottom: '6px',
    lineHeight: 1.5,
  },
};
