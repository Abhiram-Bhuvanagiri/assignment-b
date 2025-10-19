import { MoodType, ProductivityStats } from '@/types/mood';

interface Suggestion {
  text: string;
  icon: string;
}

export const getSuggestions = (
  mood: MoodType,
  stats: ProductivityStats
): Suggestion[] => {
  const suggestions: Suggestion[] = [];

  // Mood-based suggestions
  if (mood === 'stressed') {
    suggestions.push(
      { text: 'Take a 5-minute breathing break', icon: '🧘' },
      { text: 'Step away from your desk for a short walk', icon: '🚶' }
    );
  } else if (mood === 'sad') {
    suggestions.push(
      { text: 'Listen to your favorite uplifting music', icon: '🎵' },
      { text: 'Reach out to a friend or loved one', icon: '💬' }
    );
  } else if (mood === 'energetic') {
    suggestions.push(
      { text: 'Tackle your most challenging task now', icon: '💪' },
      { text: 'Channel energy into creative work', icon: '🎨' }
    );
  } else if (mood === 'calm') {
    suggestions.push(
      { text: 'Perfect time for deep focused work', icon: '🎯' },
      { text: 'Plan out your next goals mindfully', icon: '📝' }
    );
  } else if (mood === 'happy') {
    suggestions.push(
      { text: 'Share your positivity with your team', icon: '✨' },
      { text: 'Celebrate your wins today', icon: '🎉' }
    );
  }

  // Productivity-based suggestions
  if (stats.completionRate > 0.8 && stats.tasksCompleted > 3) {
    suggestions.push({
      text: 'Amazing productivity! Keep the momentum going',
      icon: '🔥',
    });
  } else if (stats.completionRate < 0.3 && stats.totalTasks > 0) {
    suggestions.push({
      text: 'Break tasks into smaller steps for easier completion',
      icon: '📋',
    });
  }

  if (stats.currentStreak >= 3) {
    suggestions.push({
      text: `${stats.currentStreak} day streak! You're on fire!`,
      icon: '🏆',
    });
  }

  return suggestions.slice(0, 3); // Return max 3 suggestions
};
