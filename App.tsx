import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { LEETCODE_150 } from './constants/problems';
import { SOLUTIONS } from './constants/solutions';
import { DESCRIPTIONS } from './constants/descriptions';
import { CardContent, Problem, ProblemDetails } from './types';
import { generateCardContent, generateProblemDetails } from './services/geminiService';
import FlashCard from './components/FlashCard';
import Sidebar from './components/Sidebar';
import ChatPanel from './components/ChatPanel';
import { Shuffle, Menu, Moon, Sun, ChevronLeft, ChevronRight, MessageCircle } from 'lucide-react';

const STORAGE_KEY_CACHE = 'dsa-flashcards-cache';
const STORAGE_KEY_DETAILS = 'dsa-flashcards-details';
const STORAGE_KEY_THEME = 'dsa-flashcards-theme';

function App() {
  // --- State ---
  const [currentTopicFilter, setCurrentTopicFilter] = useState<string | null>(null);
  const [isShuffleMode, setIsShuffleMode] = useState(false);
  const [currentProblemIndex, setCurrentProblemIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  
  // Loading & Error States
  const [isLoading, setIsLoading] = useState(false); // Back (solution) loading
  const [isDetailsLoading, setIsDetailsLoading] = useState(false); // Front (details) loading
  const [detailsError, setDetailsError] = useState(false);
  const [contentError, setContentError] = useState(false);
  
  // UI State
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  // Solution Cache
  const [contentCache, setContentCache] = useState<Record<string, CardContent>>(() => {
    const saved = localStorage.getItem(STORAGE_KEY_CACHE);
    return saved ? JSON.parse(saved) : {};
  });

  // Details Cache (Descriptions)
  const [detailsCache, setDetailsCache] = useState<Record<string, ProblemDetails>>(() => {
    const saved = localStorage.getItem(STORAGE_KEY_DETAILS);
    return saved ? JSON.parse(saved) : {};
  });

  // Theme Init
  useEffect(() => {
    const savedTheme = localStorage.getItem(STORAGE_KEY_THEME) as 'dark' | 'light' | null;
    if (savedTheme) {
      setTheme(savedTheme);
    } else if (window.matchMedia('(prefers-color-scheme: light)').matches) {
      setTheme('light');
    }
  }, []);

  useEffect(() => {
    document.documentElement.classList.remove('dark', 'light');
    document.documentElement.classList.add(theme);
    localStorage.setItem(STORAGE_KEY_THEME, theme);
  }, [theme]);

  // Derived List
  const activeProblems = useMemo(() => {
    let list = LEETCODE_150;
    if (currentTopicFilter) {
      list = list.filter(p => p.topic === currentTopicFilter);
    }
    return list;
  }, [currentTopicFilter]);

  // Shuffle Logic
  const [shuffledIndices, setShuffledIndices] = useState<number[]>([]);
  
  useEffect(() => {
    if (isShuffleMode) {
      const indices = activeProblems.map((_, i) => i);
      // Fisher-Yates
      for (let i = indices.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [indices[i], indices[j]] = [indices[j], indices[i]];
      }
      setShuffledIndices(indices);
    } else {
        setShuffledIndices([]);
    }
    // When filter/mode changes, reset index to 0 unless manually handled
    setCurrentProblemIndex(0);
    setIsFlipped(false);
  }, [isShuffleMode, activeProblems.length, currentTopicFilter]);

  const finalProblemList = isShuffleMode 
    ? shuffledIndices.map(i => activeProblems[i]).filter(Boolean) 
    : activeProblems;

  const currentProblem = finalProblemList[currentProblemIndex];

  // --- Content Fetching Helpers ---

  const getContent = useCallback((id: string) => {
    if (SOLUTIONS[id]) return SOLUTIONS[id];
    if (contentCache[id]) return contentCache[id];
    return null;
  }, [contentCache]);

  const getDetails = useCallback((id: string) => {
    if (DESCRIPTIONS[id]) return DESCRIPTIONS[id];
    if (detailsCache[id]) return detailsCache[id];
    return null;
  }, [detailsCache]);

  // Logic to load details (Front)
  const loadDetails = useCallback(async (problem: Problem) => {
    // If we already have details, don't fetch
    if (getDetails(problem.id)) return;

    setIsDetailsLoading(true);
    setDetailsError(false);
    
    try {
      const details = await generateProblemDetails(problem.title);
      setDetailsCache(prev => {
        const newCache = { ...prev, [problem.id]: details };
        localStorage.setItem(STORAGE_KEY_DETAILS, JSON.stringify(newCache));
        return newCache;
      });
    } catch (e) {
      setDetailsError(true);
    } finally {
      setIsDetailsLoading(false);
    }
  }, [getDetails]);

  // Logic to load content (Back)
  const loadContent = useCallback(async (problem: Problem) => {
    setIsLoading(true);
    setContentError(false);
    
    try {
      const content = await generateCardContent(problem.title, problem.topic);
      setContentCache(prev => {
        const newCache = { ...prev, [problem.id]: content };
        localStorage.setItem(STORAGE_KEY_CACHE, JSON.stringify(newCache));
        return newCache;
      });
    } catch (e) {
      setContentError(true);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Fetch Details when Problem Changes
  useEffect(() => {
    setDetailsError(false);
    setContentError(false);
    if (currentProblem) {
      loadDetails(currentProblem);
    }
  }, [currentProblem, loadDetails]);


  // --- Handlers ---

  const handleSelectProblem = (problemId: string) => {
      const problem = LEETCODE_150.find(p => p.id === problemId);
      if (!problem) return;

      setIsShuffleMode(false);
      setIsFlipped(false);

      if (currentTopicFilter !== problem.topic) {
          setCurrentTopicFilter(problem.topic);
          const topicProblems = LEETCODE_150.filter(p => p.topic === problem.topic);
          const index = topicProblems.findIndex(p => p.id === problemId);
          setCurrentProblemIndex(index !== -1 ? index : 0);
      } else {
          const index = activeProblems.findIndex(p => p.id === problemId);
          setCurrentProblemIndex(index !== -1 ? index : 0);
      }
  };

  const handleFlip = useCallback(async () => {
    if (!isFlipped && currentProblem) {
      const existingContent = getContent(currentProblem.id);

      if (existingContent) {
        setIsFlipped(true);
      } else {
        // Fallback to API if static solution missing
        setIsFlipped(true); // Flip immediately to show loader/error on back
        await loadContent(currentProblem);
      }
    } else {
      setIsFlipped(false);
    }
  }, [isFlipped, currentProblem, loadContent, getContent]);

  const toggleTheme = () => setTheme(prev => prev === 'dark' ? 'light' : 'dark');

  const nextCard = () => {
    if (currentProblemIndex < finalProblemList.length - 1) {
      setIsFlipped(false);
      setTimeout(() => setCurrentProblemIndex(prev => prev + 1), 200);
    }
  };

  const prevCard = () => {
    if (currentProblemIndex > 0) {
      setIsFlipped(false);
      setTimeout(() => setCurrentProblemIndex(prev => prev - 1), 200);
    }
  };

  return (
    <div className="flex h-screen w-full bg-background text-text overflow-hidden transition-colors duration-300">
      
      {/* Sidebar */}
      <Sidebar 
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        currentTopicFilter={currentTopicFilter}
        currentProblemId={currentProblem?.id || ''}
        onSelectTopic={(t) => { setCurrentTopicFilter(t); setIsSidebarOpen(false); setIsShuffleMode(false); }}
        onSelectProblem={handleSelectProblem}
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col h-full relative overflow-hidden">
        
        {/* Header */}
        <header className="h-16 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between px-4 lg:px-8 bg-surface/80 backdrop-blur z-10 transition-colors shrink-0">
          <div className="flex items-center gap-4">
            <button onClick={() => setIsSidebarOpen(true)} className="lg:hidden p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors">
              <Menu className="w-6 h-6" />
            </button>
            <h1 className="text-xl font-bold tracking-tight text-text flex items-center gap-2">
              <span className="hidden sm:inline-block opacity-50 font-normal">Topic:</span>
              {currentTopicFilter || "All Problems"}
            </h1>
          </div>

          <div className="flex items-center gap-3">
             <div className="text-sm font-mono text-muted bg-slate-100 dark:bg-slate-800 px-3 py-1 rounded-md hidden sm:block">
                {currentProblemIndex + 1} <span className="opacity-40">/</span> {finalProblemList.length}
             </div>

            <div className="h-6 w-px bg-slate-200 dark:bg-slate-800 mx-1 hidden sm:block"></div>

            <button 
                onClick={() => setIsShuffleMode(!isShuffleMode)}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${isShuffleMode ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'bg-slate-100 dark:bg-slate-800 text-muted hover:text-text'}`}
            >
                <Shuffle className="w-4 h-4" />
                <span className="hidden sm:inline">Shuffle</span>
            </button>
            
            <button onClick={toggleTheme} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors text-muted hover:text-text">
              {theme === 'dark' ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-slate-600" />}
            </button>
          </div>
        </header>

        {/* Content Body */}
        <main className="flex-1 relative overflow-y-auto bg-slate-50/50 dark:bg-black/20">
            
            {/* Background Gradients */}
            <div className="absolute top-0 left-0 w-full min-h-full overflow-hidden pointer-events-none z-0 opacity-10 dark:opacity-30">
                <div className="fixed top-1/4 left-1/4 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[100px]" />
                <div className="fixed bottom-1/4 right-1/4 w-[500px] h-[500px] bg-accent/20 rounded-full blur-[100px]" />
            </div>

            {/* Scrollable Center Container */}
            <div className="min-h-full w-full flex flex-col items-center justify-center p-4 py-8 lg:p-8">
                <div className="w-full max-w-6xl z-10 flex flex-col items-center">
                    {finalProblemList.length > 0 ? (
                        <div className="w-full flex flex-col items-center gap-8">
                            <FlashCard 
                                problem={currentProblem}
                                details={getDetails(currentProblem.id)}
                                content={getContent(currentProblem.id)}
                                isFlipped={isFlipped}
                                isLoading={isLoading}
                                isDetailsLoading={isDetailsLoading}
                                onFlip={handleFlip}
                                hasDetailsError={detailsError}
                                hasContentError={contentError}
                                onRetryDetails={() => loadDetails(currentProblem)}
                                onRetryContent={() => loadContent(currentProblem)}
                            />

                            {/* Navigation Footer */}
                            <div className="flex items-center gap-6">
                                <button 
                                    onClick={prevCard}
                                    disabled={currentProblemIndex === 0}
                                    className="p-4 rounded-full bg-surface border border-slate-200 dark:border-slate-800 text-text shadow-xl disabled:opacity-30 disabled:cursor-not-allowed hover:bg-primary hover:border-primary hover:text-white hover:scale-110 active:scale-95 transition-all duration-300"
                                >
                                    <ChevronLeft className="w-6 h-6" />
                                </button>

                                <div className="text-sm font-mono font-medium text-muted bg-surface/50 px-4 py-2 rounded-full border border-slate-200 dark:border-slate-800 backdrop-blur-sm sm:hidden">
                                    {currentProblemIndex + 1} / {finalProblemList.length}
                                </div>

                                <button 
                                    onClick={nextCard}
                                    disabled={currentProblemIndex === finalProblemList.length - 1}
                                    className="p-4 rounded-full bg-primary text-white shadow-xl shadow-primary/30 disabled:opacity-30 disabled:cursor-not-allowed hover:bg-primary/90 hover:scale-110 active:scale-95 transition-all duration-300"
                                >
                                    <ChevronRight className="w-6 h-6" />
                                </button>
                            </div>
                        </div>
                    ) : (
                        <div className="text-center text-muted">
                            No problems found.
                        </div>
                    )}
                </div>
            </div>

            {/* Chat Toggle Button (Floating) */}
            <button
                onClick={() => setIsChatOpen(true)}
                className={`
                    fixed bottom-6 right-6 lg:bottom-10 lg:right-10 z-30
                    bg-accent hover:bg-accent/90 text-white p-4 rounded-full shadow-2xl shadow-accent/30
                    transition-transform hover:scale-110 active:scale-95 flex items-center justify-center
                    ${isChatOpen ? 'hidden' : 'flex'}
                `}
                title="Ask AI Tutor"
            >
                <MessageCircle className="w-6 h-6" />
            </button>

        </main>
      </div>

      {/* Chat Panel */}
      <ChatPanel 
        problemTitle={currentProblem?.title} 
        context={getContent(currentProblem?.id || '')}
        isOpen={isChatOpen}
        onClose={() => setIsChatOpen(false)}
      />

    </div>
  );
}

export default App;