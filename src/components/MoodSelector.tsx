import { MoodType } from '@/types/mood';
import { moods } from '@/data/moods';
import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';

interface MoodSelectorProps {
  selectedMood: MoodType | null;
  onSelectMood: (mood: MoodType) => void;
}

export const MoodSelector = ({ selectedMood, onSelectMood }: MoodSelectorProps) => {
  return (
    <Card className="glass-card p-6 animate-fade-in">
      <h2 className="text-2xl font-bold mb-4">How are you feeling?</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {moods.map((mood) => (
          <button
            key={mood.type}
            onClick={() => onSelectMood(mood.type)}
            className={cn(
              "group relative p-6 rounded-2xl transition-all duration-300 hover:scale-105 hover:shadow-lg",
              "border-2 border-transparent",
              selectedMood === mood.type
                ? "border-primary shadow-lg scale-105"
                : "hover:border-primary/30"
            )}
            style={{
              background: selectedMood === mood.type 
                ? `linear-gradient(135deg, ${mood.color} 0%, ${mood.color}dd 100%)`
                : 'rgba(255, 255, 255, 0.5)',
            }}
          >
            <div className="flex flex-col items-center gap-2">
              <span className="text-4xl group-hover:scale-110 transition-transform">
                {mood.emoji}
              </span>
              <span className={cn(
                "text-sm font-semibold",
                selectedMood === mood.type ? "text-white" : "text-foreground"
              )}>
                {mood.label}
              </span>
            </div>
          </button>
        ))}
      </div>
    </Card>
  );
};
