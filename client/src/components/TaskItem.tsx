import { useState } from 'react';
import { Check } from 'lucide-react';

interface TaskItemProps {
  icon: React.ReactNode;
  title: string;
  completed?: boolean;
  onComplete?: () => void;
}

/**
 * TaskItem Component
 * عرض مهمة واحدة مع أيقونة وزر تحقق
 * - الخلفية: رصاصية داكنة
 * - النص: ذهبي لامع
 * - الزر: يتحول إلى علامة تحقق زرقاء عند الضغط
 */
export default function TaskItem({ icon, title, completed: initialCompleted = false, onComplete }: TaskItemProps) {
  const [completed, setCompleted] = useState(initialCompleted);
  const [showCheckmark, setShowCheckmark] = useState(false);

  const handleComplete = () => {
    if (!completed) {
      setShowCheckmark(true);
      setCompleted(true);
      onComplete?.();
      
      // إزالة الحركة بعد انتهاء الرسم المتحرك
      setTimeout(() => setShowCheckmark(false), 600);
    }
  };

  return (
    <div className="flex items-center justify-between p-4 bg-[#2a2a2a] rounded-lg border border-[#3a3a3a] hover:border-[#d4af37] transition-all duration-300 hover:shadow-lg hover:shadow-[#d4af37]/20">
      {/* الأيقونة والعنوان */}
      <div className="flex items-center gap-4 flex-1">
        <div className="text-[#d4af37] text-2xl flex-shrink-0">
          {icon}
        </div>
        <span className="text-[#d4af37] text-lg font-medium">{title}</span>
      </div>

      {/* زر التحقق */}
      <button
        onClick={handleComplete}
        disabled={completed}
        className={`flex-shrink-0 w-10 h-10 rounded-lg border-2 flex items-center justify-center transition-all duration-300 ${
          completed
            ? 'bg-blue-500 border-blue-500'
            : 'border-[#d4af37] hover:bg-[#d4af37]/10 hover:shadow-lg hover:shadow-blue-500/50'
        }`}
      >
        {showCheckmark && (
          <Check className="w-6 h-6 text-white checkmark-animation" strokeWidth={3} />
        )}
        {completed && !showCheckmark && (
          <Check className="w-6 h-6 text-white" strokeWidth={3} />
        )}
      </button>
    </div>
  );
}
