import { Mood } from '@/types/mood';

export const moods: Mood[] = [
  {
    type: 'happy',
    emoji: '😊',
    label: 'Happy',
    color: 'hsl(45, 100%, 60%)',
    gradient: 'mood-bg-happy',
  },
  {
    type: 'calm',
    emoji: '😌',
    label: 'Calm',
    color: 'hsl(200, 70%, 55%)',
    gradient: 'mood-bg-calm',
  },
  {
    type: 'energetic',
    emoji: '⚡',
    label: 'Energetic',
    color: 'hsl(320, 80%, 60%)',
    gradient: 'mood-bg-energetic',
  },
  {
    type: 'stressed',
    emoji: '😰',
    label: 'Stressed',
    color: 'hsl(15, 80%, 55%)',
    gradient: 'mood-bg-stressed',
  },
  {
    type: 'sad',
    emoji: '😢',
    label: 'Sad',
    color: 'hsl(220, 40%, 50%)',
    gradient: 'mood-bg-sad',
  },
  {
    type: 'neutral',
    emoji: '😐',
    label: 'Neutral',
    color: 'hsl(0, 0%, 60%)',
    gradient: 'mood-bg-neutral',
  },
];
