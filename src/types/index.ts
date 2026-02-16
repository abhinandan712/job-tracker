export interface StepArtifact {
  uploaded: boolean;
  fileName?: string;
  uploadedAt?: string;
}

export interface BuildState {
  currentStep: number;
  artifacts: Record<string, StepArtifact>;
  lovableLink: string;
  githubLink: string;
  deployLink: string;
  setCurrentStep: (step: number) => void;
  uploadArtifact: (step: number, fileName: string) => void;
  setLovableLink: (link: string) => void;
  setGithubLink: (link: string) => void;
  setDeployLink: (link: string) => void;
}

export interface StepConfig {
  number: number;
  route: string;
  title: string;
}
