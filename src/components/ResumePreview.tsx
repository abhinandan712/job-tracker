import { useResumeStore } from '../store/resumeStore';
import { getTemplateStyles, getHeaderStyles, getSectionTitleStyles } from '../utils/templateStyles';

export default function ResumePreview() {
  const { resume, template } = useResumeStore();

  const hasContent = resume.personalInfo.name || resume.summary || resume.experience.length > 0 || 
    resume.projects.length > 0 || resume.education.length > 0 || resume.skills;

  const previewStyles = getTemplateStyles(template);
  const headerStyles = getHeaderStyles(template);
  const sectionTitleStyles = getSectionTitleStyles(template);

  if (!hasContent) {
    return (
      <div style={previewStyles}>
        <div style={styles.emptyState}>Start filling out the form to see your resume preview</div>
      </div>
    );
  }

  return (
    <div style={previewStyles}>
      {resume.personalInfo.name && (
        <div style={headerStyles}>
          <h1 style={styles.name}>{resume.personalInfo.name}</h1>
          <div style={styles.contact}>
            {resume.personalInfo.email && <span>{resume.personalInfo.email}</span>}
            {resume.personalInfo.phone && <span> • {resume.personalInfo.phone}</span>}
            {resume.personalInfo.location && <span> • {resume.personalInfo.location}</span>}
          </div>
          {(resume.links.github || resume.links.linkedin) && (
            <div style={styles.links}>
              {resume.links.github && <span>{resume.links.github}</span>}
              {resume.links.linkedin && <span> • {resume.links.linkedin}</span>}
            </div>
          )}
        </div>
      )}

      {resume.summary && (
        <div style={styles.section}>
          <h2 style={sectionTitleStyles}>Summary</h2>
          <p style={styles.text}>{resume.summary}</p>
        </div>
      )}

      {resume.experience.length > 0 && (
        <div style={styles.section}>
          <h2 style={sectionTitleStyles}>Experience</h2>
          {resume.experience.map((exp) => (
            <div key={exp.id} style={styles.entry}>
              <div style={styles.entryHeader}>
                <strong>{exp.position}</strong>
                <span style={styles.date}>
                  {exp.startDate} - {exp.endDate}
                </span>
              </div>
              <div style={styles.company}>{exp.company}</div>
              <p style={styles.text}>{exp.description}</p>
            </div>
          ))}
        </div>
      )}

      {resume.projects.length > 0 && (
        <div style={styles.section}>
          <h2 style={sectionTitleStyles}>Projects</h2>
          {resume.projects.map((proj) => (
            <div key={proj.id} style={styles.entry}>
              <strong>{proj.name}</strong>
              <p style={styles.text}>{proj.description}</p>
              <div style={styles.tech}>{proj.technologies}</div>
            </div>
          ))}
        </div>
      )}

      {resume.education.length > 0 && (
        <div style={styles.section}>
          <h2 style={sectionTitleStyles}>Education</h2>
          {resume.education.map((edu) => (
            <div key={edu.id} style={styles.entry}>
              <div style={styles.entryHeader}>
                <strong>{edu.school}</strong>
                <span style={styles.date}>
                  {edu.startDate} - {edu.endDate}
                </span>
              </div>
              <div style={styles.degree}>
                {edu.degree} in {edu.field}
              </div>
            </div>
          ))}
        </div>
      )}

      {resume.skills && (
        <div style={styles.section}>
          <h2 style={sectionTitleStyles}>Skills</h2>
          <p style={styles.text}>{resume.skills}</p>
        </div>
      )}
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  emptyState: {
    textAlign: 'center',
    color: '#999',
    fontSize: '14px',
    padding: '60px 20px',
  },
  name: {
    fontSize: '32px',
    fontWeight: 700,
    margin: '0 0 8px 0',
  },
  contact: {
    fontSize: '14px',
    color: '#666',
  },
  links: {
    fontSize: '14px',
    color: '#666',
    marginTop: '4px',
  },
  section: {
    marginBottom: '24px',
  },
  entry: {
    marginBottom: '16px',
  },
  entryHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    marginBottom: '4px',
  },
  date: {
    fontSize: '14px',
    color: '#666',
  },
  company: {
    fontSize: '14px',
    color: '#666',
    marginBottom: '8px',
  },
  degree: {
    fontSize: '14px',
    color: '#666',
  },
  text: {
    fontSize: '14px',
    margin: '8px 0',
  },
  tech: {
    fontSize: '13px',
    color: '#666',
    fontStyle: 'italic',
    marginTop: '4px',
  },
};
