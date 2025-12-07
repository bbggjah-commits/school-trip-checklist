import { useState } from 'react';
import TaskSection from '@/components/TaskSection';
import { Backpack, Camera, Sparkles, Wallet, Clock, MapPin, CheckCircle } from 'lucide-react';

/**
 * Home Page - ليلة ما قبل السفرة المدرسية
 * 
 * التصميم:
 * - الخلفية: رصاصي متموج مع تدرجات سوداء
 * - العنوان الرئيسي: ذهبي لامع يتوهج كل 5 ثواني
 * - المهام: منظمة في قسمين (الليلة السابقة، يوم السفرة)
 * - الأيقونات: بدلاً من الإيموجيز
 * - الأزرار: تتحول إلى علامات تحقق زرقاء عند الضغط
 */
export default function Home() {
  const [completedTasks, setCompletedTasks] = useState<Set<string>>(new Set());

  const nightBeforeTasks = [
    {
      id: 'night-1',
      icon: <Backpack size={28} />,
      title: 'تحضير الملابس والأشياء قبل النوم'
    },
    {
      id: 'night-2',
      icon: <Camera size={28} />,
      title: 'التصوير وتوثيق اللحظات'
    },
    {
      id: 'night-3',
      icon: <Sparkles size={28} />,
      title: 'سكن كير قبل النوم'
    },
    {
      id: 'night-4',
      icon: <Wallet size={28} />,
      title: 'وضع النقود في الحقيبة'
    }
  ];

  const tripDayTasks = [
    {
      id: 'day-1',
      icon: <Clock size={28} />,
      title: 'الاستيقاظ في الساعة السابعة 7:00'
    },
    {
      id: 'day-2',
      icon: <Camera size={28} />,
      title: 'توثيق لحظات ما قبل الخروج'
    },
    {
      id: 'day-3',
      icon: <CheckCircle size={28} />,
      title: 'التأكد من وضع كل شيء في الحقيبة'
    }
  ];

  const handleTaskComplete = (taskId: string) => {
    const newCompleted = new Set(completedTasks);
    newCompleted.add(taskId);
    setCompletedTasks(newCompleted);
  };

  return (
    <div className="min-h-screen wave-bg">
      {/* الخلفية المتموجة */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a1a] via-[#2a2a2a] to-[#1a1a1a]"></div>
      </div>

      {/* المحتوى */}
      <div className="relative z-10">
        {/* الرأس */}
        <header className="text-center pt-12 pb-8 px-4">
          <h1 className="text-5xl md:text-6xl font-bold gold-glow mb-4">
            ليلة ما قبل السفرة المدرسية
          </h1>
          <p className="text-[#a0a0a0] text-lg md:text-xl">
            قائمة المهام الأساسية للفتيات
          </p>
        </header>

        {/* المهام */}
        <main className="container max-w-4xl mx-auto px-4 pb-16">
          {/* قسم الليلة السابقة */}
          <section className="mb-16 bg-[#1a1a1a]/50 backdrop-blur-sm p-8 rounded-xl border border-[#3a3a3a]">
            <div className="flex items-center gap-3 mb-8">
              <Sparkles className="text-[#d4af37]" size={32} />
              <h2 className="text-4xl font-bold gold-glow">
                المهام في الليلة السابقة
              </h2>
            </div>
            <TaskSection
              title=""
              tasks={nightBeforeTasks}
              onTaskComplete={handleTaskComplete}
            />
          </section>

          {/* قسم يوم السفرة */}
          <section className="mb-16 bg-[#1a1a1a]/50 backdrop-blur-sm p-8 rounded-xl border border-[#3a3a3a]">
            <div className="flex items-center gap-3 mb-8">
              <MapPin className="text-[#d4af37]" size={32} />
              <h2 className="text-4xl font-bold gold-glow">
                المهام في يوم السفرة
              </h2>
            </div>
            <TaskSection
              title=""
              tasks={tripDayTasks}
              onTaskComplete={handleTaskComplete}
            />
          </section>

          {/* ملخص التقدم */}
          <section className="text-center bg-gradient-to-r from-[#2a2a2a] to-[#1a1a1a] p-8 rounded-xl border border-[#d4af37]/30">
            <p className="text-[#d4af37] text-xl font-semibold">
              تم إكمال {completedTasks.size} من {nightBeforeTasks.length + tripDayTasks.length} مهام
            </p>
            <div className="mt-4 w-full bg-[#3a3a3a] rounded-full h-2 overflow-hidden">
              <div
                className="bg-gradient-to-r from-[#d4af37] to-blue-500 h-full transition-all duration-300"
                style={{
                  width: `${(completedTasks.size / (nightBeforeTasks.length + tripDayTasks.length)) * 100}%`
                }}
              ></div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
