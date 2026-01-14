import React from 'react';
import { ALL_TOPICS, Topic } from '../types';
import { X, Check } from 'lucide-react';

interface TopicSelectorProps {
  isOpen: boolean;
  onClose: () => void;
  selectedTopics: Set<string>;
  toggleTopic: (topic: string) => void;
  selectAll: () => void;
  deselectAll: () => void;
}

const TopicSelector: React.FC<TopicSelectorProps> = ({ 
  isOpen, onClose, selectedTopics, toggleTopic, selectAll, deselectAll 
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-surface w-full max-w-3xl max-h-[85vh] rounded-2xl border border-slate-700 shadow-2xl flex flex-col">
        
        {/* Header */}
        <div className="p-6 border-b border-slate-700 flex justify-between items-center bg-slate-800/50 rounded-t-2xl">
          <div>
            <h2 className="text-xl font-bold text-white">Filter Topics</h2>
            <p className="text-sm text-slate-400">Select topics to include in your shuffle session.</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-slate-700 rounded-full transition-colors text-slate-400 hover:text-white">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Controls */}
        <div className="px-6 py-4 flex gap-3 border-b border-slate-700/50 bg-slate-900/20">
            <button onClick={selectAll} className="text-xs font-semibold text-primary hover:text-primary/80 px-3 py-1.5 rounded bg-primary/10 hover:bg-primary/20 transition-colors">
                Select All
            </button>
            <button onClick={deselectAll} className="text-xs font-semibold text-slate-400 hover:text-white px-3 py-1.5 rounded bg-slate-800 hover:bg-slate-700 transition-colors">
                Deselect All
            </button>
            <span className="ml-auto text-xs text-slate-500 py-1.5">
                {selectedTopics.size} selected
            </span>
        </div>

        {/* Grid */}
        <div className="flex-1 overflow-y-auto p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {ALL_TOPICS.map((topic) => {
            const isSelected = selectedTopics.has(topic);
            return (
              <button
                key={topic}
                onClick={() => toggleTopic(topic)}
                className={`
                  flex items-center justify-between p-3 rounded-lg border text-left text-sm font-medium transition-all duration-200
                  ${isSelected 
                    ? 'bg-primary/10 border-primary text-white shadow-[0_0_10px_rgba(59,130,246,0.15)]' 
                    : 'bg-slate-800/40 border-slate-700 text-slate-400 hover:border-slate-600 hover:bg-slate-800'
                  }
                `}
              >
                <span className="truncate">{topic}</span>
                {isSelected && <Check className="w-4 h-4 text-primary" />}
              </button>
            );
          })}
        </div>
        
        {/* Footer */}
        <div className="p-4 border-t border-slate-700 bg-slate-800/50 rounded-b-2xl flex justify-end">
            <button 
                onClick={onClose}
                className="bg-primary hover:bg-primary/90 text-white font-semibold py-2 px-6 rounded-xl transition-all shadow-lg shadow-primary/20 active:scale-95"
            >
                Done
            </button>
        </div>

      </div>
    </div>
  );
};

export default TopicSelector;
