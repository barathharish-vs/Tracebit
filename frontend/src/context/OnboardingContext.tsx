import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

export type ProjectPlatform = 'react' | 'nextjs' | 'vue' | 'angular' | 'javascript';
export type ProjectEnvironment = 'development' | 'staging' | 'production';

export interface OnboardingWorkspace {
  id: string;
  name: string;
  slug: string;
}

export interface OnboardingProject {
  id: string;
  workspaceId: string;
  name: string;
  websiteUrl: string;
  platform: ProjectPlatform;
  environment: ProjectEnvironment;
}

interface OnboardingState {
  workspace: OnboardingWorkspace | null;
  project: OnboardingProject | null;
  sdkConnected: boolean;
}

interface OnboardingContextValue extends OnboardingState {
  saveWorkspace: (name: string, slug: string) => OnboardingWorkspace;
  saveProject: (input: {
    name: string;
    websiteUrl: string;
    platform: ProjectPlatform;
    environment: ProjectEnvironment;
  }) => OnboardingProject | null;
  setSdkConnected: (connected: boolean) => void;
  resetOnboarding: () => void;
}

const STORAGE_KEY = 'tracebit_onboarding_demo_v1';

const DEFAULT_STATE: OnboardingState = {
  workspace: null,
  project: null,
  sdkConnected: false,
};

function loadInitialState(): OnboardingState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<OnboardingState>;
    return {
      workspace: parsed.workspace ?? null,
      project: parsed.project ?? null,
      sdkConnected: Boolean(parsed.sdkConnected),
    };
  } catch {
    return DEFAULT_STATE;
  }
}

function generateLocalId(prefix: string): string {
  const random = Math.random().toString(36).slice(2, 8);
  return `${prefix}_${random}`;
}

const OnboardingContext = createContext<OnboardingContextValue | null>(null);

export function OnboardingProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<OnboardingState>(loadInitialState);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors in restricted environments
    }
  }, [state]);

  const saveWorkspace = (name: string, slug: string): OnboardingWorkspace => {
    const workspace: OnboardingWorkspace = {
      id: state.workspace?.id ?? generateLocalId('ws'),
      name: name.trim(),
      slug: slug.trim(),
    };
    setState((prev) => ({ ...prev, workspace }));
    return workspace;
  };

  const saveProject = (input: {
    name: string;
    websiteUrl: string;
    platform: ProjectPlatform;
    environment: ProjectEnvironment;
  }): OnboardingProject | null => {
    if (!state.workspace) return null;
    const project: OnboardingProject = {
      id: state.project?.id ?? generateLocalId('proj'),
      workspaceId: state.workspace.id,
      name: input.name.trim(),
      websiteUrl: input.websiteUrl.trim(),
      platform: input.platform,
      environment: input.environment,
    };
    setState((prev) => ({ ...prev, project }));
    return project;
  };

  const setSdkConnected = (sdkConnected: boolean) => {
    setState((prev) => ({ ...prev, sdkConnected }));
  };

  const resetOnboarding = () => {
    setState(DEFAULT_STATE);
  };

  return (
    <OnboardingContext.Provider
      value={{
        ...state,
        saveWorkspace,
        saveProject,
        setSdkConnected,
        resetOnboarding,
      }}
    >
      {children}
    </OnboardingContext.Provider>
  );
}

export function useOnboarding(): OnboardingContextValue {
  const ctx = useContext(OnboardingContext);
  if (!ctx) {
    throw new Error('useOnboarding must be used within an OnboardingProvider');
  }
  return ctx;
}
