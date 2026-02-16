import { TemplateType } from '../store/resumeStore';

export const getTemplateStyles = (template: TemplateType) => {
  const base = {
    background: 'white',
    padding: '48px',
    maxWidth: '800px',
    margin: '0 auto',
    color: '#1a1a1a',
    lineHeight: 1.6,
    minHeight: '400px',
  };

  const templates = {
    classic: {
      ...base,
      fontFamily: 'Georgia, serif',
    },
    modern: {
      ...base,
      fontFamily: 'system-ui, sans-serif',
      padding: '40px',
    },
    minimal: {
      ...base,
      fontFamily: 'system-ui, sans-serif',
      padding: '60px 40px',
    },
  };

  return templates[template];
};

export const getHeaderStyles = (template: TemplateType) => {
  const templates = {
    classic: {
      borderBottom: '2px solid #1a1a1a',
      paddingBottom: '16px',
      marginBottom: '24px',
    },
    modern: {
      borderBottom: '1px solid #ddd',
      paddingBottom: '20px',
      marginBottom: '28px',
    },
    minimal: {
      borderBottom: 'none',
      paddingBottom: '12px',
      marginBottom: '32px',
    },
  };

  return templates[template];
};

export const getSectionTitleStyles = (template: TemplateType) => {
  const base = {
    fontSize: '18px',
    fontWeight: 700,
    marginBottom: '12px',
    paddingBottom: '4px',
  };

  const templates = {
    classic: {
      ...base,
      textTransform: 'uppercase' as const,
      letterSpacing: '1px',
      borderBottom: '1px solid #ddd',
    },
    modern: {
      ...base,
      textTransform: 'none' as const,
      letterSpacing: '0',
      borderBottom: '2px solid #1a1a1a',
    },
    minimal: {
      ...base,
      textTransform: 'none' as const,
      letterSpacing: '0',
      borderBottom: 'none',
      fontSize: '16px',
      fontWeight: 600,
    },
  };

  return templates[template];
};
