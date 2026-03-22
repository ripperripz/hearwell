export type Screen =
  | 'onboarding' | 'welcome' | 'profile' | 'audio' | 'questionnaire'
  | 'results' | 'email' | 'confirmation' | 'edu' | 'userProfile';

export type Band = 'normal' | 'mild' | 'moderate' | 'severe';

export type Ear = 'left' | 'right';

export interface ToneTest {
  ear: Ear;
  freq: 500 | 1000 | 2000 | 4000;
}

export interface Profile {
  age: string;
  selfRating: string;
  noise: string;
  aids: string;
  family: string;
}

export interface AudioResults {
  [key: string]: boolean;
}

export interface Answers {
  [key: string]: number;
}

export interface Scores {
  audio: number;
  questionnaire: number;
  combined: number;
  band: Band;
}

export interface EmailData {
  name: string;
  email: string;
  phone: string;
  sent: boolean;
}

export interface Preferences {
  emailReminders: boolean;
  retestReminder: boolean;
  newsletter: boolean;
  largeText: boolean;
  headphoneMode: boolean;
  volume: number;
}

export interface AppState {
  currentScreen: Screen;
  profile: Partial<Profile>;
  audioResults: AudioResults;
  answers: Answers;
  scores: Scores;
  emailData: Partial<EmailData>;
  storeMode: boolean;
  storeModeOpen: boolean;
  toastMessage: string | null;
  preferences: Preferences;
  onboardingComplete: boolean;
  sessionsToday: number;
  settingsOpen: boolean;
  shareSheetOpen: boolean;
}

export interface AppActions {
  goTo: (screen: Screen) => void;
  setProfile: (key: keyof Profile, value: string) => void;
  setAudioResult: (key: string, heard: boolean) => void;
  setAnswer: (qId: string, score: number) => void;
  calculateScores: () => void;
  setEmailData: (data: Partial<EmailData>) => void;
  showToast: (message: string) => void;
  hideToast: () => void;
  openStoreMode: () => void;
  closeStoreMode: () => void;
  resetSession: () => void;
  setPreference: <K extends keyof Preferences>(key: K, value: Preferences[K]) => void;
  completeOnboarding: () => void;
  incrementSessions: () => void;
  openSettings: () => void;
  closeSettings: () => void;
  openShareSheet: () => void;
  closeShareSheet: () => void;
  retestOnly: () => void;
}

export interface Question {
  id: string;
  text: string;
  options: { label: string; score: number }[];
}

export interface EduArticle {
  id: string;
  title: string;
  tag: string;
  tagColor: string;
  emoji: string;
  summary: string;
  readTime: number;
  fullContent?: string;
  category?: string;
}

export interface BandConfig {
  label: string;
  color: string;
  description: string;
}
