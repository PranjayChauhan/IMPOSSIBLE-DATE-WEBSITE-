export type StepNumber = 1 | 2 | 3 | 4;

export interface DateOption {
  id: string;
  label: string;
  value: string;
  isCustom?: boolean;
}

export interface TimeOption {
  id: string;
  emoji: string;
  time: string;
  label: string;
}

export interface FoodOption {
  id: string;
  emoji: string;
  name: string;
  description: string;
  tag?: string;
}

export interface AppState {
  step: StepNumber;
  selectedDate: string;
  selectedTime: string;
  selectedFood: string[];
  dodgeAttempts: number;
  currentFunnyMessage: string | null;
  soundEnabled: boolean;
  reelMode: boolean;
  programmerMode: boolean;
}

export interface ToastMessage {
  id: string;
  text: string;
  icon?: string;
  type?: 'info' | 'success' | 'warning' | 'easter-egg';
}
