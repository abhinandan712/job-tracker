const ACTION_VERBS = [
  'built', 'developed', 'designed', 'implemented', 'led', 'improved', 
  'created', 'optimized', 'automated', 'managed', 'launched', 'delivered',
  'achieved', 'increased', 'reduced', 'established', 'coordinated', 'executed',
  'analyzed', 'architected', 'collaborated', 'streamlined', 'enhanced', 'drove'
];

export const checkActionVerb = (text: string): boolean => {
  const firstWord = text.trim().split(/\s+/)[0]?.toLowerCase();
  return ACTION_VERBS.includes(firstWord);
};

export const checkHasNumbers = (text: string): boolean => {
  return /\d/.test(text);
};

export const getBulletSuggestions = (text: string): string[] => {
  const suggestions: string[] = [];
  
  if (!checkActionVerb(text)) {
    suggestions.push('Start with a strong action verb.');
  }
  
  if (!checkHasNumbers(text)) {
    suggestions.push('Add measurable impact (numbers).');
  }
  
  return suggestions;
};
