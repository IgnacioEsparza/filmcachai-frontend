import type { Source } from '../types';

interface SourceSwitchProps {
    source: Source;
    onChange: (source: Source) => void;
    disabled?: boolean;
}

export default function SourceSwitch({ source, onChange, disabled = false }: SourceSwitchProps) {
    const handleToggle = () => {
        if (disabled) return;
        onChange(source === 'tmdb' ? 'ai' : 'tmdb');
    };

    return (
        <div className={`flex items-center gap-4 ${disabled ? 'opacity-50' : ''}`}>
            <span className={`font-medium text-sm transition-colors ${source === 'tmdb' ? 'text-cyan-400' : 'text-gray-400'}`}>
                TMDB
            </span>

            <button
                onClick={handleToggle}
                disabled={disabled}
                className={`
          relative w-16 h-8 rounded-full transition-all duration-300
          ${source === 'ai'
                        ? 'bg-gradient-to-r from-purple-500 to-pink-500'
                        : 'bg-gradient-to-r from-cyan-500 to-blue-500'
                    }
          ${disabled ? 'cursor-not-allowed' : 'cursor-pointer hover:shadow-lg'}
        `}
                aria-label={`Cambiar a ${source === 'tmdb' ? 'IA' : 'TMDB'}`}
            >
                <div className={`
          absolute top-1 w-6 h-6 bg-white rounded-full shadow-lg
          transition-all duration-300 ease-out
          ${source === 'ai' ? 'left-9' : 'left-1'}
        `}>
                    <span className="flex items-center justify-center h-full text-xs">
                        {source === 'ai' ? '🤖' : '🎬'}
                    </span>
                </div>
            </button>

            <span className={`font-medium text-sm transition-colors ${source === 'ai' ? 'text-pink-400' : 'text-gray-400'}`}>
                IA (Gemini)
            </span>
        </div>
    );
}
