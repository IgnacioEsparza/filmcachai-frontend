import { type Mood, MOODS } from '../types';

interface MoodButtonProps {
    mood: (typeof MOODS)[number];
    isSelected: boolean;
    onClick: (mood: Mood) => void;
}

export default function MoodButton({ mood, isSelected, onClick }: MoodButtonProps) {
    return (
        <button
            onClick={() => onClick(mood.id)}
            className={`
        group relative overflow-hidden rounded-2xl p-6 
        transition-all duration-300 ease-out
        hover:scale-105 hover:shadow-2xl
        active:scale-95
        ${isSelected
                    ? `bg-gradient-to-br ${mood.color} shadow-xl ring-4 ring-white/30`
                    : 'bg-gray-800/50 hover:bg-gray-700/50 backdrop-blur-sm'
                }
      `}
        >
            {/* Glow effect */}
            <div className={`
        absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300
        bg-gradient-to-br ${mood.color} blur-xl
      `} />

            {/* Content */}
            <div className="relative z-10 flex flex-col items-center gap-3">
                <span className="text-5xl transition-transform duration-300 group-hover:scale-110 group-hover:animate-bounce">
                    {mood.emoji}
                </span>
                <span className={`
          font-bold text-lg tracking-wide
          ${isSelected ? 'text-white' : 'text-gray-200 group-hover:text-white'}
        `}>
                    {mood.label}
                </span>
            </div>

            {/* Selected indicator */}
            {isSelected && (
                <div className="absolute -top-1 -right-1 w-6 h-6 bg-white rounded-full flex items-center justify-center shadow-lg">
                    <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                </div>
            )}
        </button>
    );
}
