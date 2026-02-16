import { create } from 'zustand';

interface JobTrackerState {
  currentStep: number;
  artifacts: Record<string, { uploaded: boolean; fileName?: string }>;
  lovableLink: string;
  githubLink: string;
  deployLink: string;
  testChecklistPassed: boolean;
  setCurrentStep: (step: number) => void;
  uploadArtifact: (step: number, fileName: string) => void;
  setLovableLink: (link: string) => void;
  setGithubLink: (link: string) => void;
  setDeployLink: (link: string) => void;
  setTestChecklistPassed: (passed: boolean) => void;
}

const loadFromStorage = () => {
  const stored = localStorage.getItem('jobTrackerData');
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch {
      return { currentStep: 1, artifacts: {}, lovableLink: '', githubLink: '', deployLink: '', testChecklistPassed: false };
    }
  }
  return { currentStep: 1, artifacts: {}, lovableLink: '', githubLink: '', deployLink: '', testChecklistPassed: false };
};

const saveToStorage = (state: any) => {
  localStorage.setItem('jobTrackerData', JSON.stringify(state));
};

export const useJobTrackerStore = create<JobTrackerState>((set) => {
  const initial = loadFromStorage();
  return {
    currentStep: initial.currentStep,
    artifacts: initial.artifacts,
    lovableLink: initial.lovableLink,
    githubLink: initial.githubLink,
    deployLink: initial.deployLink,
    testChecklistPassed: initial.testChecklistPassed,
    setCurrentStep: (step) => set((state) => {
      const newState = { ...state, currentStep: step };
      saveToStorage(newState);
      return newState;
    }),
    uploadArtifact: (step, fileName) => set((state) => {
      const newState = {
        ...state,
        artifacts: {
          ...state.artifacts,
          [`jt_step_${step}_artifact`]: { uploaded: true, fileName },
        },
        currentStep: Math.max(state.currentStep, step + 1),
      };
      saveToStorage(newState);
      return newState;
    }),
    setLovableLink: (link) => set((state) => {
      const newState = { ...state, lovableLink: link };
      saveToStorage(newState);
      return newState;
    }),
    setGithubLink: (link) => set((state) => {
      const newState = { ...state, githubLink: link };
      saveToStorage(newState);
      return newState;
    }),
    setDeployLink: (link) => set((state) => {
      const newState = { ...state, deployLink: link };
      saveToStorage(newState);
      return newState;
    }),
    setTestChecklistPassed: (passed) => set((state) => {
      const newState = { ...state, testChecklistPassed: passed };
      saveToStorage(newState);
      return newState;
    }),
  };
});
