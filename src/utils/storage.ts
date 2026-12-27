import { SurpriseStorageState } from '../types';

const STORAGE_KEY = 'alina_ny_2027_surprise_v1';

export const defaultStorageState: SurpriseStorageState = {
  quizBestScore: null,
  quizCompleted: false,
  heartsBestScore: 0,
  heartsCompleted: false,
  openedGifts: [],
  giftsCompleted: false,
  dateUnlocked: false,
  dateResponse: null,
  selectedDateVibe: null,
};

export function loadSurpriseState(): SurpriseStorageState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...defaultStorageState };
    const parsed = JSON.parse(raw) as Partial<SurpriseStorageState>;
    return {
      quizBestScore: typeof parsed.quizBestScore === 'number' ? parsed.quizBestScore : null,
      quizCompleted: Boolean(parsed.quizCompleted),
      heartsBestScore: typeof parsed.heartsBestScore === 'number' ? parsed.heartsBestScore : 0,
      heartsCompleted: Boolean(parsed.heartsCompleted),
      openedGifts: Array.isArray(parsed.openedGifts)
        ? parsed.openedGifts.filter((id): id is string => typeof id === 'string')
        : [],
      giftsCompleted: Boolean(parsed.giftsCompleted),
      dateUnlocked: Boolean(parsed.dateUnlocked),
      dateResponse:
        parsed.dateResponse === 'yes' || parsed.dateResponse === 'thinking'
          ? parsed.dateResponse
          : null,
      selectedDateVibe:
        typeof parsed.selectedDateVibe === 'string' ? parsed.selectedDateVibe : null,
    };
  } catch {
    return { ...defaultStorageState };
  }
}

export function saveSurpriseState(next: SurpriseStorageState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Gracefully ignore storage quota or private browsing errors
  }
}
