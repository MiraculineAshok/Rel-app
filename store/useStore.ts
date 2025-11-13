import { create } from 'zustand';
import { User, Assessment, CalculatorType } from '@/types';

interface AppState {
  user: User;
  currentAssessment: Partial<Assessment> | null;
  onboardingCompleted: boolean;
  setUser: (user: User) => void;
  addAssessment: (assessment: Assessment) => void;
  setCurrentAssessment: (assessment: Partial<Assessment> | null) => void;
  setOnboardingCompleted: (completed: boolean) => void;
}

export const useStore = create<AppState>((set) => ({
  user: {
    isGuest: true,
    assessments: [],
  },
  currentAssessment: null,
  onboardingCompleted: false,
  setUser: (user) => set({ user }),
  addAssessment: (assessment) =>
    set((state) => ({
      user: {
        ...state.user,
        assessments: [...state.user.assessments, assessment],
      },
    })),
  setCurrentAssessment: (assessment) => set({ currentAssessment: assessment }),
  setOnboardingCompleted: (completed) => set({ onboardingCompleted: completed }),
}));

