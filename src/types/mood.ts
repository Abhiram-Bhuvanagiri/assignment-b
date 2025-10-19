export type MoodType = 'happy' | 'calm' | 'energetic' | 'stressed' | 'sad' | 'neutral';

export interface Mood {
  type: MoodType;
  emoji: string;
  label: string;
  color: string;
  gradient: string;
}

export interface Task {
  id: string;
  text: string;
  completed: boolean;
  createdAt: Date;
}

export interface MoodEntry {
  mood: MoodType;
  timestamp: Date;
}

export interface ProductivityStats {
  tasksCompleted: number;
  totalTasks: number;
  currentStreak: number;
  completionRate: number;
}
