import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useResumeStore } from '../store/resumeStore';
import ResumePreview from '../components/ResumePreview';
import ATSScorePanel from '../components/ATSScorePanel';
import TemplateTabs from '../components/TemplateTabs';
import { getBulletSuggestions } from '../utils/bulletGuidance';

export default function Builder() {
  const navigate = useNavigate();
  const {
    resume,
    updatePersonalInfo,
    updateSummary,
    addEducation,
    removeEducation,
    addExperience,
    removeExperience,
    addProject,
    removeProject,
    updateSkills,
    updateLinks,
    loadSampleData,
  } = useResumeStore();

  const [newEdu, setNewEdu] = useState({ school: '', degree: '', field: '', startDate: '', endDate: '' });
  const [newExp, setNewExp] = useState({ company: '', position: '', startDate: '', endDate: '', description: '' });
  const [newProj, setNewProj] = useState({ name: '', description: '', technologies: '' });

  return (
    <div style={styles.container}>
      <nav style={styles.nav}>
        <button onClick={() => navigate('/builder')} style={styles.navBtn}>Builder</button>
        <button onClick={() => navigate('/preview')} style={styles.navBtn}>Preview</button>
        <button onClick={() => navigate('/proof')} style={styles.navBtn}>Proof</button>
      </nav>

      <div style={styles.content}>
        <div style={styles.formColumn}>
          <div style={styles.header}>
            <h1 style={styles.title}>Resume Builder</h1>
            <button onClick={loadSampleData} style={styles.sampleBtn}>Load Sample Data</button>
          </div>

          <div style={styles.section}>
            <h2 style={styles.sectionTitle}>Personal Info</h2>
            <input
              placeholder="Full Name"
              value={resume.personalInfo.name}
              onChange={(e) => updatePersonalInfo({ name: e.target.value })}
              style={styles.input}
            />
            <input
              placeholder="Email"
              value={resume.personalInfo.email}
              onChange={(e) => updatePersonalInfo({ email: e.target.value })}
              style={styles.input}
            />
            <input
              placeholder="Phone"
              value={resume.personalInfo.phone}
              onChange={(e) => updatePersonalInfo({ phone: e.target.value })}
              style={styles.input}
            />
            <input
              placeholder="Location"
              value={resume.personalInfo.location}
              onChange={(e) => updatePersonalInfo({ location: e.target.value })}
              style={styles.input}
            />
          </div>

          <div style={styles.section}>
            <h2 style={styles.sectionTitle}>Summary</h2>
            <textarea
              placeholder="Professional summary..."
              value={resume.summary}
              onChange={(e) => updateSummary(e.target.value)}
              style={styles.textarea}
              rows={4}
            />
          </div>

          <div style={styles.section}>
            <h2 style={styles.sectionTitle}>Education</h2>
            {resume.education.map((edu) => (
              <div key={edu.id} style={styles.item}>
                <div>{edu.degree} in {edu.field} - {edu.school}</div>
                <button onClick={() => removeEducation(edu.id)} style={styles.removeBtn}>Remove</button>
              </div>
            ))}
            <div style={styles.addForm}>
              <input placeholder="School" value={newEdu.school} onChange={(e) => setNewEdu({ ...newEdu, school: e.target.value })} style={styles.inputSmall} />
              <input placeholder="Degree" value={newEdu.degree} onChange={(e) => setNewEdu({ ...newEdu, degree: e.target.value })} style={styles.inputSmall} />
              <input placeholder="Field" value={newEdu.field} onChange={(e) => setNewEdu({ ...newEdu, field: e.target.value })} style={styles.inputSmall} />
              <input placeholder="Start" value={newEdu.startDate} onChange={(e) => setNewEdu({ ...newEdu, startDate: e.target.value })} style={styles.inputSmall} />
              <input placeholder="End" value={newEdu.endDate} onChange={(e) => setNewEdu({ ...newEdu, endDate: e.target.value })} style={styles.inputSmall} />
              <button
                onClick={() => {
                  if (newEdu.school) {
                    addEducation({ ...newEdu, id: Date.now().toString() });
                    setNewEdu({ school: '', degree: '', field: '', startDate: '', endDate: '' });
                  }
                }}
                style={styles.addBtn}
              >
                Add
              </button>
            </div>
          </div>

          <div style={styles.section}>
            <h2 style={styles.sectionTitle}>Experience</h2>
            {resume.experience.map((exp) => (
              <div key={exp.id} style={styles.item}>
                <div>{exp.position} at {exp.company}</div>
                <button onClick={() => removeExperience(exp.id)} style={styles.removeBtn}>Remove</button>
              </div>
            ))}
            <div style={styles.addForm}>
              <input placeholder="Company" value={newExp.company} onChange={(e) => setNewExp({ ...newExp, company: e.target.value })} style={styles.inputSmall} />
              <input placeholder="Position" value={newExp.position} onChange={(e) => setNewExp({ ...newExp, position: e.target.value })} style={styles.inputSmall} />
              <input placeholder="Start" value={newExp.startDate} onChange={(e) => setNewExp({ ...newExp, startDate: e.target.value })} style={styles.inputSmall} />
              <input placeholder="End" value={newExp.endDate} onChange={(e) => setNewExp({ ...newExp, endDate: e.target.value })} style={styles.inputSmall} />
              <textarea placeholder="Description" value={newExp.description} onChange={(e) => setNewExp({ ...newExp, description: e.target.value })} style={styles.textareaSmall} rows={2} />
              {newExp.description && getBulletSuggestions(newExp.description).map((sug, i) => (
                <div key={i} style={styles.hint}>{sug}</div>
              ))}
              <button
                onClick={() => {
                  if (newExp.company && newExp.position) {
                    addExperience({ ...newExp, id: Date.now().toString() });
                    setNewExp({ company: '', position: '', startDate: '', endDate: '', description: '' });
                  }
                }}
                style={styles.addBtn}
              >
                Add
              </button>
            </div>
          </div>

          <div style={styles.section}>
            <h2 style={styles.sectionTitle}>Projects</h2>
            {resume.projects.map((proj) => (
              <div key={proj.id} style={styles.item}>
                <div>{proj.name}</div>
                <button onClick={() => removeProject(proj.id)} style={styles.removeBtn}>Remove</button>
              </div>
            ))}
            <div style={styles.addForm}>
              <input placeholder="Project Name" value={newProj.name} onChange={(e) => setNewProj({ ...newProj, name: e.target.value })} style={styles.inputSmall} />
              <textarea placeholder="Description" value={newProj.description} onChange={(e) => setNewProj({ ...newProj, description: e.target.value })} style={styles.textareaSmall} rows={2} />
              {newProj.description && getBulletSuggestions(newProj.description).map((sug, i) => (
                <div key={i} style={styles.hint}>{sug}</div>
              ))}
              <input placeholder="Technologies" value={newProj.technologies} onChange={(e) => setNewProj({ ...newProj, technologies: e.target.value })} style={styles.inputSmall} />
              <button
                onClick={() => {
                  if (newProj.name) {
                    addProject({ ...newProj, id: Date.now().toString() });
                    setNewProj({ name: '', description: '', technologies: '' });
                  }
                }}
                style={styles.addBtn}
              >
                Add
              </button>
            </div>
          </div>

          <div style={styles.section}>
            <h2 style={styles.sectionTitle}>Skills</h2>
            <input
              placeholder="Comma-separated skills"
              value={resume.skills}
              onChange={(e) => updateSkills(e.target.value)}
              style={styles.input}
            />
          </div>

          <div style={styles.section}>
            <h2 style={styles.sectionTitle}>Links</h2>
            <input
              placeholder="GitHub"
              value={resume.links.github}
              onChange={(e) => updateLinks({ github: e.target.value })}
              style={styles.input}
            />
            <input
              placeholder="LinkedIn"
              value={resume.links.linkedin}
              onChange={(e) => updateLinks({ linkedin: e.target.value })}
              style={styles.input}
            />
          </div>
        </div>

        <div style={styles.previewColumn}>
          <div style={styles.previewSticky}>
            <ATSScorePanel />
            <TemplateTabs />
            <h3 style={styles.previewTitle}>Live Preview</h3>
            <div style={styles.previewContainer}>
              <ResumePreview />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: { minHeight: '100vh', background: '#fafafa', fontFamily: 'system-ui, sans-serif' },
  nav: { display: 'flex', gap: '16px', padding: '16px 24px', background: 'white', borderBottom: '1px solid #ddd' },
  navBtn: { padding: '8px 16px', background: 'transparent', border: '1px solid #ddd', borderRadius: '4px', cursor: 'pointer', fontWeight: 500 },
  content: { display: 'flex', gap: '24px', padding: '24px', maxWidth: '1600px', margin: '0 auto' },
  formColumn: { flex: '0 0 50%', overflowY: 'auto' },
  previewColumn: { flex: '0 0 50%', position: 'sticky', top: '24px', height: 'fit-content' },
  previewSticky: { position: 'sticky', top: '24px' },
  previewTitle: { fontSize: '18px', fontWeight: 600, marginBottom: '16px' },
  previewContainer: { background: 'white', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)', maxHeight: 'calc(100vh - 100px)', overflowY: 'auto' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' },
  title: { fontSize: '28px', fontWeight: 600 },
  sampleBtn: { padding: '8px 16px', background: '#1a1a1a', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '14px' },
  section: { background: 'white', padding: '24px', borderRadius: '8px', marginBottom: '16px' },
  sectionTitle: { fontSize: '16px', fontWeight: 600, marginBottom: '16px' },
  input: { width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '4px', marginBottom: '12px', fontSize: '14px' },
  textarea: { width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '4px', marginBottom: '12px', fontSize: '14px', fontFamily: 'inherit', resize: 'vertical' },
  inputSmall: { width: '100%', padding: '8px', border: '1px solid #ddd', borderRadius: '4px', marginBottom: '8px', fontSize: '13px' },
  textareaSmall: { width: '100%', padding: '8px', border: '1px solid #ddd', borderRadius: '4px', marginBottom: '8px', fontSize: '13px', fontFamily: 'inherit', resize: 'vertical' },
  item: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px', background: '#f9f9f9', borderRadius: '4px', marginBottom: '8px', fontSize: '14px' },
  removeBtn: { padding: '4px 12px', background: '#dc3545', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '12px' },
  addForm: { marginTop: '12px', padding: '16px', background: '#f9f9f9', borderRadius: '4px' },
  addBtn: { width: '100%', padding: '8px', background: '#28a745', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 500 },
  hint: { fontSize: '12px', color: '#666', fontStyle: 'italic', marginBottom: '8px', padding: '6px 8px', background: '#fff3cd', borderRadius: '3px' },
};
