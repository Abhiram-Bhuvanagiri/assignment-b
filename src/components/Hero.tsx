import { Button } from '@/components/ui/button';
import { ArrowDown } from 'lucide-react';
import heroImage from '@/assets/hero-dashboard.png';

interface HeroProps {
  onGetStarted: () => void;
}

export const Hero = ({ onGetStarted }: HeroProps) => {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 mood-bg-default animate-gradient opacity-90" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center animate-fade-in">
          <div className="mb-6 inline-block">
            <span className="text-6xl mb-4 block">🌈</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-white drop-shadow-lg">
            LifeLens
          </h1>
          
          <p className="text-2xl md:text-3xl mb-8 text-white/95 font-light">
            Track your emotions. Boost your productivity.
          </p>
          
          <p className="text-lg md:text-xl mb-12 text-white/90 max-w-2xl mx-auto">
            An interactive dashboard that adapts to your emotional state and workflow patterns,
            providing AI-driven insights to help you thrive.
          </p>

          <div className="mb-12">
            <img 
              src={heroImage} 
              alt="LifeLens Dashboard Preview" 
              className="rounded-2xl shadow-2xl mx-auto max-w-3xl w-full animate-scale-in"
            />
          </div>
          
          <Button
            size="lg"
            onClick={onGetStarted}
            className="text-lg px-8 py-6 bg-white text-primary hover:bg-white/90 shadow-xl hover:scale-105 transition-all"
          >
            Get Started
            <ArrowDown className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>
    </section>
  );
};
