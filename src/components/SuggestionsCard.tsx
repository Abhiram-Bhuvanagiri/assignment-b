import { Card } from '@/components/ui/card';
import { Lightbulb } from 'lucide-react';

interface Suggestion {
  text: string;
  icon: string;
}

interface SuggestionsCardProps {
  suggestions: Suggestion[];
}

export const SuggestionsCard = ({ suggestions }: SuggestionsCardProps) => {
  if (suggestions.length === 0) return null;

  return (
    <Card className="glass-card p-6 animate-slide-up">
      <div className="flex items-center gap-2 mb-4">
        <Lightbulb className="h-6 w-6 text-accent" />
        <h2 className="text-2xl font-bold">AI Suggestions</h2>
      </div>
      <div className="space-y-3">
        {suggestions.map((suggestion, index) => (
          <div
            key={index}
            className="flex items-start gap-3 p-4 rounded-xl bg-accent/10 border border-accent/20 hover:bg-accent/20 transition-colors"
          >
            <span className="text-2xl">{suggestion.icon}</span>
            <p className="flex-1 text-sm leading-relaxed">{suggestion.text}</p>
          </div>
        ))}
      </div>
    </Card>
  );
};
