import TaskItem from './TaskItem';

interface Task {
  id: string;
  icon: React.ReactNode;
  title: string;
}

interface TaskSectionProps {
  title: string;
  tasks: Task[];
  onTaskComplete?: (taskId: string) => void;
}

/**
 * TaskSection Component
 * عرض قسم من المهام مع عنوان
 * - العنوان: ذهبي لامع مع تأثير التوهج
 * - المهام: قائمة من TaskItem
 */
export default function TaskSection({ title, tasks, onTaskComplete }: TaskSectionProps) {
  return (
    <div className="space-y-4">
      <h2 className="text-3xl font-bold text-[#d4af37] gold-glow mb-6">
        {title}
      </h2>
      <div className="space-y-3">
        {tasks.map((task) => (
          <TaskItem
            key={task.id}
            icon={task.icon}
            title={task.title}
            onComplete={() => onTaskComplete?.(task.id)}
          />
        ))}
      </div>
    </div>
  );
}
