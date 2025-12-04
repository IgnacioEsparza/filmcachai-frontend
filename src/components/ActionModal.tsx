import type { Action } from '../types';

interface ActionModalProps {
    isOpen: boolean;
    moodLabel: string;
    onSelect: (action: Action) => void;
    onClose: () => void;
}

export default function ActionModal({ isOpen, moodLabel, onSelect, onClose }: ActionModalProps) {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/70 backdrop-blur-sm"
                onClick={onClose}
            />

            {/* Modal */}
            <div className="relative bg-gray-900/95 backdrop-blur-xl rounded-3xl p-8 max-w-md w-full shadow-2xl border border-gray-700/50 animate-in zoom-in-95 duration-200">
                {/* Close button */}
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
                >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>

                {/* Header */}
                <div className="text-center mb-8">
                    <h2 className="text-2xl font-bold text-white mb-2">
                        ¿Qué deseas hacer con tu <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">{moodLabel}</span>?
                    </h2>
                    <p className="text-gray-400 text-sm">
                        Elige si quieres potenciar o contrarrestar este estado de ánimo
                    </p>
                </div>

                {/* Options */}
                <div className="grid grid-cols-2 gap-4">
                    <button
                        onClick={() => onSelect('potenciar')}
                        className="group relative overflow-hidden rounded-2xl p-6 bg-gradient-to-br from-green-500/20 to-emerald-600/20 border border-green-500/30 hover:border-green-400/50 transition-all duration-300 hover:scale-105"
                    >
                        <div className="absolute inset-0 bg-gradient-to-br from-green-500 to-emerald-600 opacity-0 group-hover:opacity-20 transition-opacity" />
                        <div className="relative z-10 flex flex-col items-center gap-3">
                            <span className="text-4xl">⬆️</span>
                            <span className="text-white font-bold">Potenciar</span>
                            <span className="text-gray-400 text-xs text-center">
                                Películas que intensifiquen tu emoción actual
                            </span>
                        </div>
                    </button>

                    <button
                        onClick={() => onSelect('contrarrestar')}
                        className="group relative overflow-hidden rounded-2xl p-6 bg-gradient-to-br from-blue-500/20 to-cyan-600/20 border border-blue-500/30 hover:border-blue-400/50 transition-all duration-300 hover:scale-105"
                    >
                        <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-cyan-600 opacity-0 group-hover:opacity-20 transition-opacity" />
                        <div className="relative z-10 flex flex-col items-center gap-3">
                            <span className="text-4xl">⬇️</span>
                            <span className="text-white font-bold">Contrarrestar</span>
                            <span className="text-gray-400 text-xs text-center">
                                Películas que equilibren tu estado emocional
                            </span>
                        </div>
                    </button>
                </div>
            </div>
        </div>
    );
}
