import { create } from 'zustand';
import { BuildState } from '../types';

export const useBuildStore = create<BuildState>((set) => ({
  currentStep: 1,
  artifacts: {},
  lovableLink: '',
  githubLink: '',
  deployLink: '',
  setCurrentStep: (step) => set({ currentStep: step }),
  uploadArtifact: (step, fileName) =>
    set((state) => ({
      artifacts: {
        ...state.artifacts,
        [`rb_step_${step}_artifact`]: {
          uploaded: true,
          fileName,
          uploadedAt: new Date().toISOString(),
        },
      },
      currentStep: Math.max(state.currentStep, step + 1),
    })),
  setLovableLink: (link) => set({ lovableLink: link }),
  setGithubLink: (link) => set({ githubLink: link }),
  setDeployLink: (link) => set({ deployLink: link }),
}));
