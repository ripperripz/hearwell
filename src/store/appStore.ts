import { create } from 'zustand';
import type { Screen, Profile, EmailData, AppState, AppActions, Band, Preferences } from '../types';

const defaultPreferences: Preferences = {
    emailReminders: false,
    retestReminder: false,
    newsletter: false,
    largeText: false,
    headphoneMode: false,
    volume: 0.3,
};

const initialState: AppState = {
    currentScreen: 'welcome',
    profile: {},
    audioResults: {},
    answers: {},
    scores: { audio: 0, questionnaire: 0, combined: 0, band: 'normal' },
    emailData: {},
    storeMode: false,
    storeModeOpen: false,
    toastMessage: null,
    preferences: { ...defaultPreferences },
    onboardingComplete: localStorage.getItem('hearwell-visited') === 'true',
    sessionsToday: 0,
    settingsOpen: false,
    shareSheetOpen: false,
};

export const useAppStore = create<AppState & AppActions>((set, get) => ({
    ...initialState,

    // If not onboarded, start on onboarding
    currentScreen: initialState.onboardingComplete ? 'welcome' : 'onboarding',

    goTo: (screen: Screen) => set({ currentScreen: screen }),

    setProfile: (key: keyof Profile, value: string) =>
        set((s) => ({ profile: { ...s.profile, [key]: value } })),

    setAudioResult: (key: string, heard: boolean) =>
        set((s) => ({ audioResults: { ...s.audioResults, [key]: heard } })),

    setAnswer: (qId: string, score: number) =>
        set((s) => ({ answers: { ...s.answers, [qId]: score } })),

    calculateScores: () => {
        const { audioResults, answers } = get();
        const heardCount = Object.values(audioResults).filter(Boolean).length;
        const audioScore = (heardCount / 8) * 100;
        const qRaw = Object.values(answers).reduce((sum, v) => sum + v, 0);
        const qScore = 100 - (qRaw / 40) * 100;
        const combined = Math.round(audioScore * 0.6 + qScore * 0.4);
        let band: Band = 'severe';
        if (combined >= 80) band = 'normal';
        else if (combined >= 65) band = 'mild';
        else if (combined >= 50) band = 'moderate';
        set({ scores: { audio: Math.round(audioScore), questionnaire: Math.round(qScore), combined, band } });
    },

    setEmailData: (data: Partial<EmailData>) =>
        set((s) => ({ emailData: { ...s.emailData, ...data } })),

    showToast: (message: string) => {
        set({ toastMessage: message });
        setTimeout(() => {
            set({ toastMessage: null });
        }, 3000);
    },

    hideToast: () => set({ toastMessage: null }),

    openStoreMode: () => set({ storeModeOpen: true, storeMode: true }),

    closeStoreMode: () => set({ storeModeOpen: false }),

    resetSession: () => {
        const sessions = get().sessionsToday;
        set({
            currentScreen: 'welcome',
            profile: {},
            audioResults: {},
            answers: {},
            scores: { audio: 0, questionnaire: 0, combined: 0, band: 'normal' },
            emailData: {},
            storeModeOpen: false,
            sessionsToday: sessions + 1,
        });
    },

    setPreference: <K extends keyof Preferences>(key: K, value: Preferences[K]) =>
        set((s) => {
            const newPrefs = { ...s.preferences, [key]: value };
            // Apply large text mode
            if (key === 'largeText') {
                document.documentElement.style.setProperty('--font-scale', value ? '1.2' : '1');
            }
            return { preferences: newPrefs };
        }),

    completeOnboarding: () => {
        localStorage.setItem('hearwell-visited', 'true');
        set({ onboardingComplete: true, currentScreen: 'welcome' });
    },

    incrementSessions: () =>
        set((s) => ({ sessionsToday: s.sessionsToday + 1 })),

    openSettings: () => set({ settingsOpen: true }),
    closeSettings: () => set({ settingsOpen: false }),

    openShareSheet: () => set({ shareSheetOpen: true }),
    closeShareSheet: () => set({ shareSheetOpen: false }),

    retestOnly: () =>
        set({
            currentScreen: 'audio',
            audioResults: {},
            answers: {},
            scores: { audio: 0, questionnaire: 0, combined: 0, band: 'normal' },
        }),
}));
