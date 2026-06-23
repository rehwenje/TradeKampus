import { create } from "zustand";

type AppState = {
  hasCompletedOnboarding: boolean;
  selectedMood: string | null;
  completeOnboarding: () => void;
  setSelectedMood: (mood: string) => void;
};

export const useAppStore = create<AppState>((set) => ({
  hasCompletedOnboarding: false,
  selectedMood: null,
  completeOnboarding: () => set({ hasCompletedOnboarding: true }),
  setSelectedMood: (mood) => set({ selectedMood: mood }),
}));
