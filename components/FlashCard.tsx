import React, { useState } from 'react';
import { CardContent, Problem, ProblemDetails } from '../types';
import { Loader2, Zap, Clock, Box, Code2, Coffee, ArrowRight, Lightbulb, RefreshCw } from 'lucide-react';

interface FlashCardProps {
  problem: Problem;
  details: ProblemDetails | null;
  content: CardContent | null;
  isFlipped: boolean;
  isLoading: boolean;
  isDetailsLoading: boolean;
  onFlip: () => void;
  hasDetailsError?: boolean;
  hasContentError?: boolean;
  onRetryDetails?: () => void;
  onRetryContent?: () => void;
}

const FlashCard: React.FC<FlashCardProps> = ({ 
  problem, 
  details,
  content, 
  isFlipped, 
  isLoading, 
  isDetailsLoading,
  onFlip,
  hasDetailsError,
  hasContentError,
  onRetryDetails,
  onRetryContent
}) => {
  const [language, setLanguage] = useState<'python' | 'java'>('python');

  // Prevent flip when clicking language toggle or reading text
  const handleInteractiveClick = (e: React.MouseEvent) => {
    e.stopPropagation();
  };
  
  const handleLanguageSwitch = (e: React.MouseEvent, lang: 'python' | 'java') => {
    e.stopPropagation();
    setLanguage(lang);
  };
  
  // Helper to determine badge color based on difficulty
  const getDifficultyColor = (diff: string) => {
    switch (diff) {
      case 'Easy': return 'bg-emerald-100 text-emerald-700 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/20';
      case 'Medium': return 'bg-amber-100 text-amber-700 border-amber-200 dark:bg-amber-500/10 dark:text-amber-400 dark:border-amber-500/20';
      case 'Hard': return 'bg-rose-100 text-rose-700 border-rose-200 dark:bg-rose-500/10 dark:text-rose-400 dark:border-rose-500/20';
      default: return 'bg-slate-100 text-slate-700 dark:bg-slate-500/10 dark:text-slate-500';
    }
  };

  return (
    <div 
      className="w-full max-w-4xl mx-auto h-[650px] perspective-1000 cursor-pointer group select-none transition-all"
      onClick={onFlip}
    >
      <div className={`relative w-full h-full duration-700 transform-style-3d ${isFlipped ? 'rotate-y-180' : ''}`}>
        
        {/* FRONT SIDE (Question) */}
        <div className="absolute w-full h-full backface-hidden rounded-3xl bg-surface border border-slate-200 dark:border-slate-800 flex flex-col overflow-hidden shadow-xl dark:shadow-black/60 transition-shadow hover:shadow-2xl">
            {/* Decorative background gradient */}
            <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-blue-500 via-violet-500 to-blue-500 opacity-90" />
            
            {/* Front Header */}
            <div className="p-8 pb-6 border-b border-slate-100 dark:border-slate-800/50 flex justify-between items-start bg-slate-50/50 dark:bg-slate-900/40 backdrop-blur-sm">
                <div>
                    <span className="inline-block px-3 py-1 rounded-full text-[11px] font-bold tracking-widest uppercase bg-primary/5 text-primary mb-3 border border-primary/10">
                        {problem.topic}
                    </span>
                    <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-slate-100 leading-tight tracking-tight">
                        {problem.title}
                    </h2>
                </div>
                <div className={`shrink-0 ml-4 px-3 py-1.5 rounded-full text-xs font-bold border shadow-sm ${getDifficultyColor(problem.difficulty)}`}>
                    {problem.difficulty}
                </div>
            </div>

            {/* Front Content (Scrollable) */}
            <div className="flex-1 p-8 overflow-y-auto custom-scrollbar flex flex-col" onClick={handleInteractiveClick}>
                {isDetailsLoading ? (
                    <div className="flex-1 flex flex-col items-center justify-center text-muted gap-3">
                        <Loader2 className="w-8 h-8 animate-spin text-primary" />
                        <span className="text-sm font-medium">Loading Problem Details...</span>
                    </div>
                ) : hasDetailsError ? (
                    <div className="flex-1 flex flex-col items-center justify-center gap-4 text-slate-500 dark:text-slate-400">
                        <p className="font-medium">Failed to load problem details.</p>
                        <button 
                            onClick={(e) => { e.stopPropagation(); onRetryDetails?.(); }}
                            className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20"
                        >
                            <RefreshCw className="w-4 h-4" />
                            Retry
                        </button>
                    </div>
                ) : details ? (
                    <div className="space-y-8">
                        <div className="prose prose-slate dark:prose-invert prose-lg max-w-none text-slate-700 dark:text-slate-300 leading-relaxed font-sans">
                           {/* Render description line by line to respect paragraphs */}
                           {details.description.split('\n\n').map((paragraph, idx) => (
                             <p key={idx} className="mb-4 last:mb-0">{paragraph}</p>
                           ))}
                        </div>
                        
                        <div className="space-y-3">
                            <h4 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider flex items-center gap-2">
                                <Code2 className="w-4 h-4" /> Example
                            </h4>
                            <div className="bg-white dark:bg-slate-950 rounded-xl p-5 border border-slate-200 dark:border-slate-800 text-sm font-mono text-slate-800 dark:text-slate-300 shadow-sm whitespace-pre-wrap leading-relaxed overflow-x-auto ring-1 ring-slate-900/5">
                                {details.example}
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="flex-1 flex items-center justify-center text-red-400 text-sm">
                        Details unavailable.
                    </div>
                )}
            </div>
            
            {/* Front Footer */}
            <div className="p-4 border-t border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/20 text-center">
                <div className="flex flex-col items-center gap-2">
                    <p className="text-slate-500 dark:text-slate-400 text-sm font-medium flex items-center gap-2 animate-pulse">
                        Tap to reveal Solution <ArrowRight className="w-4 h-4" />
                    </p>
                </div>
            </div>
        </div>

        {/* BACK SIDE (Solution) */}
        <div className="absolute w-full h-full backface-hidden rotate-y-180 rounded-3xl bg-surface border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col shadow-xl dark:shadow-black/60 text-left">
           {/* Decorative background gradient */}
           <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-emerald-500 via-primary to-emerald-500 opacity-90" />

          {isLoading ? (
            <div className="flex-1 flex flex-col items-center justify-center gap-4 text-muted">
              <Loader2 className="w-10 h-10 animate-spin text-primary" />
              <p className="font-medium">Generating Smart Solution...</p>
            </div>
          ) : hasContentError ? (
            <div className="flex-1 flex flex-col items-center justify-center gap-4 text-slate-500 dark:text-slate-400">
                <p className="font-medium">Failed to generate solution.</p>
                <button 
                    onClick={(e) => { e.stopPropagation(); onRetryContent?.(); }}
                    className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20"
                >
                    <RefreshCw className="w-4 h-4" />
                    Retry Generation
                </button>
            </div>
          ) : content ? (
            <div className="flex flex-col h-full overflow-y-auto custom-scrollbar" onClick={handleInteractiveClick}>
              
              {/* Header on Back */}
              <div className="px-6 py-5 border-b border-slate-200 dark:border-slate-800 bg-slate-50/90 dark:bg-slate-900/90 backdrop-blur sticky top-0 z-10 flex justify-between items-center shadow-sm">
                <div className="flex-1 min-w-0 mr-4">
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white truncate">{problem.title}</h3>
                </div>
                
                {/* Language Toggle */}
                <div className="flex bg-slate-200/50 dark:bg-slate-800 p-1 rounded-lg border border-slate-200 dark:border-slate-700 shrink-0">
                    <button 
                        onClick={(e) => handleLanguageSwitch(e, 'python')}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-bold transition-all ${language === 'python' ? 'bg-white dark:bg-primary text-primary dark:text-white shadow-sm ring-1 ring-black/5 dark:ring-0' : 'text-slate-500 dark:text-slate-400 hover:text-text'}`}
                    >
                        <Code2 className="w-3.5 h-3.5" /> Python
                    </button>
                    <button 
                        onClick={(e) => handleLanguageSwitch(e, 'java')}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-bold transition-all ${language === 'java' ? 'bg-white dark:bg-orange-600 text-orange-600 dark:text-white shadow-sm ring-1 ring-black/5 dark:ring-0' : 'text-slate-500 dark:text-slate-400 hover:text-text'}`}
                    >
                        <Coffee className="w-3.5 h-3.5" /> Java
                    </button>
                </div>
              </div>

              <div className="p-8 space-y-8">
                {/* Intuition Section */}
                <div className="space-y-4">
                    <h4 className="text-sm font-bold text-primary uppercase tracking-wider flex items-center gap-2">
                        <Lightbulb className="w-4 h-4" /> Key Intuition
                    </h4>
                    <div className="text-slate-700 dark:text-slate-300 text-base leading-relaxed border-l-4 border-primary/50 pl-6 py-2 bg-primary/5 dark:bg-primary/10 rounded-r-xl">
                        {content.keyIntuition}
                    </div>
                </div>

                {/* Code Section */}
                <div className="space-y-3">
                    <div className="flex justify-between items-center">
                        <h4 className="text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                            {language === 'python' ? 'Python Solution' : 'Java Solution'}
                        </h4>
                    </div>
                    <div className="bg-[#1e1e2e] dark:bg-black rounded-xl border border-slate-300 dark:border-slate-800 overflow-hidden shadow-md group/code ring-1 ring-black/5">
                        <div className="bg-[#262638] dark:bg-slate-900 px-4 py-2 border-b border-slate-700 dark:border-slate-800 flex gap-2">
                             <div className="w-2.5 h-2.5 rounded-full bg-red-500/80"></div>
                             <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80"></div>
                             <div className="w-2.5 h-2.5 rounded-full bg-green-500/80"></div>
                        </div>
                        <div className="p-5 overflow-x-auto">
                           <pre className="text-sm font-mono text-slate-200 leading-relaxed whitespace-pre font-medium">
                                {language === 'python' ? content.pythonCode : content.javaCode}
                           </pre>
                        </div>
                    </div>
                </div>

                {/* Complexity Stats */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="p-5 bg-blue-50/80 dark:bg-blue-900/10 rounded-2xl border border-blue-100 dark:border-blue-500/20 flex items-center gap-4 transition-transform hover:scale-[1.02]">
                        <div className="p-2.5 bg-white dark:bg-blue-500/20 rounded-xl text-blue-600 dark:text-blue-400 shrink-0 shadow-sm">
                             <Clock className="w-5 h-5" />
                        </div>
                        <div>
                            <div className="text-xs text-blue-600/70 dark:text-blue-400/70 uppercase font-bold tracking-wide">Time Complexity</div>
                            <div className="font-mono text-slate-800 dark:text-slate-200 font-bold text-sm">{content.timeComplexity}</div>
                        </div>
                    </div>
                    <div className="p-5 bg-purple-50/80 dark:bg-purple-900/10 rounded-2xl border border-purple-100 dark:border-purple-500/20 flex items-center gap-4 transition-transform hover:scale-[1.02]">
                        <div className="p-2.5 bg-white dark:bg-purple-500/20 rounded-xl text-purple-600 dark:text-purple-400 shrink-0 shadow-sm">
                             <Box className="w-5 h-5" />
                        </div>
                        <div>
                            <div className="text-xs text-purple-600/70 dark:text-purple-400/70 uppercase font-bold tracking-wide">Space Complexity</div>
                            <div className="font-mono text-slate-800 dark:text-slate-200 font-bold text-sm">{content.spaceComplexity}</div>
                        </div>
                    </div>
                </div>
              </div>

            </div>
          ) : (
            <div className="flex items-center justify-center h-full text-red-400 p-6 text-center">
              <p>Solution not available. Please check API Key.</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default FlashCard;