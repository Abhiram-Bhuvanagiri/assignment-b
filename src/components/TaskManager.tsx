import { useState } from 'react';
import { Task } from '@/types/mood';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Plus, Trash2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface TaskManagerProps {
  tasks: Task[];
  onAddTask: (text: string) => void;
  onToggleTask: (id: string) => void;
  onDeleteTask: (id: string) => void;
}

export const TaskManager = ({
  tasks,
  onAddTask,
  onToggleTask,
  onDeleteTask,
}: TaskManagerProps) => {
  const [newTask, setNewTask] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newTask.trim()) {
      onAddTask(newTask.trim());
      setNewTask('');
    }
  };

  return (
    <Card className="glass-card p-6 animate-fade-in">
      <h2 className="text-2xl font-bold mb-4">Today's Tasks</h2>
      
      <form onSubmit={handleSubmit} className="flex gap-2 mb-4">
        <Input
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="Add a new task..."
          className="flex-1"
        />
        <Button type="submit" size="icon">
          <Plus className="h-5 w-5" />
        </Button>
      </form>

      <div className="space-y-2 max-h-[400px] overflow-y-auto">
        {tasks.length === 0 ? (
          <p className="text-muted-foreground text-center py-8">
            No tasks yet. Add one to get started! 🎯
          </p>
        ) : (
          tasks.map((task) => (
            <div
              key={task.id}
              className={cn(
                "group flex items-center gap-3 p-3 rounded-lg transition-all",
                "hover:bg-secondary/50",
                task.completed && "opacity-60"
              )}
            >
              <Checkbox
                checked={task.completed}
                onCheckedChange={() => onToggleTask(task.id)}
              />
              <span
                className={cn(
                  "flex-1 transition-all",
                  task.completed && "line-through text-muted-foreground"
                )}
              >
                {task.text}
              </span>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => onDeleteTask(task.id)}
                className="opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <Trash2 className="h-4 w-4 text-destructive" />
              </Button>
            </div>
          ))
        )}
      </div>
    </Card>
  );
};
