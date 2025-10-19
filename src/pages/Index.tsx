import { useState, useEffect } from 'react';
import { MoodType, Task, ProductivityStats } from '@/types/mood';
import { Hero } from '@/components/Hero';
import { MoodSelector } from '@/components/MoodSelector';
import { TaskManager } from '@/components/TaskManager';
import { StatsCard } from '@/components/StatsCard';
import { SuggestionsCard } from '@/components/SuggestionsCard';
import { getSuggestions } from '@/utils/suggestions';
import { moods } from '@/data/moods';
import { useToast } from '@/hooks/use-toast';

const Index = () => {
  const [showDashboard, setShowDashboard] = useState(false);
  const [selectedMood, setSelectedMood] = useState<MoodType | null>(null);
  const [tasks, setTasks] = useState<Task[]>([]);
  const { toast } = useToast();

  // Load data from localStorage
  useEffect(() => {
    const savedMood = localStorage.getItem('lifelens-mood');
    const savedTasks = localStorage.getItem('lifelens-tasks');
    const savedDashboard = localStorage.getItem('lifelens-dashboard');
    
    if (savedMood) setSelectedMood(savedMood as MoodType);
    if (savedTasks) setTasks(JSON.parse(savedTasks));
    if (savedDashboard) setShowDashboard(true);
  }, []);

  // Save mood to localStorage
  useEffect(() => {
    if (selectedMood) {
      localStorage.setItem('lifelens-mood', selectedMood);
    }
  }, [selectedMood]);

  // Save tasks to localStorage
  useEffect(() => {
    localStorage.setItem('lifelens-tasks', JSON.stringify(tasks));
  }, [tasks]);

  const handleGetStarted = () => {
    setShowDashboard(true);
    localStorage.setItem('lifelens-dashboard', 'true');
  };

  const handleSelectMood = (mood: MoodType) => {
    setSelectedMood(mood);
    const moodData = moods.find(m => m.type === mood);
    toast({
      title: `Mood set to ${moodData?.label} ${moodData?.emoji}`,
      description: 'Your dashboard has been updated!',
    });
  };

  const handleAddTask = (text: string) => {
    const newTask: Task = {
      id: crypto.randomUUID(),
      text,
      completed: false,
      createdAt: new Date(),
    };
    setTasks([...tasks, newTask]);
    toast({
      title: 'Task added',
      description: 'New task has been added to your list!',
    });
  };

  const handleToggleTask = (id: string) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const handleDeleteTask = (id: string) => {
    setTasks(tasks.filter(task => task.id !== id));
    toast({
      title: 'Task deleted',
      description: 'Task has been removed from your list.',
    });
  };

  const stats: ProductivityStats = {
    tasksCompleted: tasks.filter(t => t.completed).length,
    totalTasks: tasks.length,
    currentStreak: 3, // Would calculate this based on historical data
    completionRate: tasks.length > 0 ? tasks.filter(t => t.completed).length / tasks.length : 0,
  };

  const suggestions = selectedMood ? getSuggestions(selectedMood, stats) : [];

  const currentGradient = selectedMood 
    ? moods.find(m => m.type === selectedMood)?.gradient 
    : 'mood-bg-default';

  if (!showDashboard) {
    return <Hero onGetStarted={handleGetStarted} />;
  }

  return (
    <div className={`min-h-screen ${currentGradient} animate-gradient transition-all duration-1000`}>
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <header className="text-center mb-8 animate-fade-in">
          <h1 className="text-4xl md:text-5xl font-bold mb-2 text-white drop-shadow-lg">
            LifeLens Dashboard
          </h1>
          <p className="text-lg text-white/90">Track your emotions & boost your productivity</p>
        </header>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mb-6">
          <div className="lg:col-span-2">
            <MoodSelector selectedMood={selectedMood} onSelectMood={handleSelectMood} />
          </div>
          <div>
            <StatsCard stats={stats} />
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 mb-6">
          <TaskManager
            tasks={tasks}
            onAddTask={handleAddTask}
            onToggleTask={handleToggleTask}
            onDeleteTask={handleDeleteTask}
          />
          <SuggestionsCard suggestions={suggestions} />
        </div>

        <footer className="text-center mt-12 text-white/80 animate-fade-in">
          <p className="text-sm">
            Built with ❤️ by Abhiram Bhuvanagiri
          </p>
        </footer>
      </div>
    </div>
  );
};

export default Index;
