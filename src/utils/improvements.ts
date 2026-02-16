import { ResumeData } from '../store/resumeStore';

export const getTopImprovements = (resume: ResumeData): string[] => {
  const improvements: string[] = [];

  // Check projects
  if (resume.projects.length < 2) {
    improvements.push('Add more projects to showcase your work (target 2+).');
  }

  // Check for numbers in experience/projects
  const hasNumbers = [...resume.experience, ...resume.projects].some(item => {
    const text = 'description' in item ? item.description : item.description;
    return /\d/.test(text);
  });
  if (!hasNumbers) {
    improvements.push('Add measurable impact with numbers (%, X, k) in your bullets.');
  }

  // Check summary length
  const summaryWords = resume.summary.trim().split(/\s+/).filter(w => w.length > 0).length;
  if (summaryWords < 40) {
    improvements.push('Expand your summary to 40-120 words for better impact.');
  }

  // Check skills count
  const skillsCount = resume.skills.split(',').filter(s => s.trim().length > 0).length;
  if (skillsCount < 8) {
    improvements.push('Add more skills to reach 8+ items.');
  }

  // Check experience
  if (resume.experience.length === 0) {
    improvements.push('Add work experience, internships, or relevant project work.');
  }

  // Return top 3
  return improvements.slice(0, 3);
};
