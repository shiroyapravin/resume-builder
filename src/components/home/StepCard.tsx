import { LucideIcon } from "lucide-react";

interface StepCardProps {
  icon: LucideIcon;
  step: string;
  title: string;
  description: string;
  isActive?: boolean;
}

export default function StepCard({
  icon: Icon,
  step,
  title,
  description,
  isActive = false,
}: StepCardProps) {
  return (
    <div className={`p-6 rounded-2xl border transition-all duration-300 ${
      isActive 
        ? "bg-indigo-50 dark:bg-indigo-900/20 border-indigo-200 dark:border-indigo-800 shadow-sm" 
        : "bg-transparent border-transparent grayscale opacity-60 hover:grayscale-0 hover:opacity-100 h-full"
    }`}>
      <div className="flex items-start gap-4">
        <div className={`p-3 rounded-xl ${
          isActive 
            ? "bg-indigo-600 text-white shadow-lg" 
            : "bg-gray-100 dark:bg-gray-800 text-gray-400"
        }`}>
          <Icon className="w-6 h-6" />
        </div>
        <div>
          <span className={`text-xs font-bold uppercase tracking-widest ${
            isActive ? "text-indigo-600 dark:text-indigo-400" : "text-gray-400"
          }`}>
            {step}
          </span>
          <h3 className={`text-xl font-bold mt-1 ${
            isActive ? "text-gray-900 dark:text-gray-100" : "text-gray-500 dark:text-gray-400"
          }`}>
            {title}
          </h3>
          <p className={`mt-2 text-sm leading-relaxed ${
            isActive ? "text-gray-600 dark:text-gray-300" : "text-gray-400 dark:text-gray-500"
          }`}>
            {description}
          </p>
        </div>
      </div>
    </div>
  );
}
