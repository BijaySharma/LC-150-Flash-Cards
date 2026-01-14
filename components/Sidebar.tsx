import React, { useState, useMemo } from 'react';
import { ALL_TOPICS, Problem } from '../types';
import { LEETCODE_150 } from '../constants/problems';
import { Layers, CheckCircle2, Circle, ChevronDown, ChevronRight, Hash, X } from 'lucide-react';

interface SidebarProps {
  currentTopicFilter: string | null;
  currentProblemId: string;
  onSelectTopic: (topic: string | null) => void;
  onSelectProblem: (problemId: string) => void;
  isOpen: boolean;
  onClose: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ 
  currentTopicFilter, 
  currentProblemId,
  onSelectTopic, 
  onSelectProblem,
  isOpen, 
  onClose 
}) => {
  // State to track expanded topics
  const [expandedTopics, setExpandedTopics] = useState<Set<string>>(new Set());

  // Group problems by topic for efficient rendering
  const problemsByTopic = useMemo(() => {
    const map: Record<string, Problem[]> = {};
    LEETCODE_150.forEach(p => {
        if (!map[p.topic]) map[p.topic] = [];
        map[p.topic].push(p);
    });
    return map;
  }, []);

  const toggleTopicExpand = (topic: string) => {
    setExpandedTopics(prev => {
        const next = new Set(prev);
        if (next.has(topic)) {
            next.delete(topic);
        } else {
            next.add(topic);
        }
        return next;
    });
  };

  const handleTopicClick = (topic: string) => {
      // If we click the main topic button, we select the topic filter
      // AND we expand the menu
      onSelectTopic(topic);
      setExpandedTopics(prev => {
          const next = new Set(prev);
          next.add(topic);
          return next;
      });
  };

  return (
    <>
      {/* Mobile Backdrop */}
      <div 
        className={`
          fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden transition-opacity duration-300
          ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}
        `}
        onClick={onClose}
        aria-hidden="true"
      />

      <aside 
        className={`
          fixed inset-y-0 left-0 z-50 w-72 bg-surface border-r border-slate-200 dark:border-slate-800 transform transition-transform duration-300 ease-in-out
          ${isOpen ? 'translate-x-0' : '-translate-x-full'}
          lg:translate-x-0 lg:static lg:flex
          flex flex-col h-full shadow-2xl lg:shadow-none
        `}
      >
        <div className="p-6 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between shrink-0 bg-surface">
          <h2 className="text-lg font-bold flex items-center gap-2 text-text">
            <Layers className="w-5 h-5 text-primary" />
            DSA Roadmap
          </h2>
          <button onClick={onClose} className="lg:hidden text-muted hover:text-text p-1 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-1 min-h-0 pb-20 lg:pb-4">
          <button
            onClick={() => { onSelectTopic(null); onClose(); }}
            className={`
              w-full text-left px-4 py-3 rounded-xl text-sm font-bold transition-all flex items-center gap-3 mb-4
              ${currentTopicFilter === null 
                ? 'bg-primary text-white shadow-lg shadow-primary/25' 
                : 'text-muted bg-slate-100 dark:bg-slate-800/50 hover:bg-slate-200 dark:hover:bg-slate-800 hover:text-text'
              }
            `}
          >
            <div className={`w-2 h-2 rounded-full ${currentTopicFilter === null ? 'bg-white' : 'bg-slate-400'}`} />
            All Problems ({LEETCODE_150.length})
          </button>

          {ALL_TOPICS.map(topic => {
            const isSelected = currentTopicFilter === topic;
            const isExpanded = expandedTopics.has(topic) || isSelected; // Auto expand if selected
            const topicProblems = problemsByTopic[topic] || [];

            return (
              <div key={topic} className="mb-1">
                <div className="flex items-center gap-1 group">
                    <button
                      onClick={() => handleTopicClick(topic)}
                      className={`
                        flex-1 text-left px-3 py-2.5 rounded-lg text-sm transition-colors flex items-center gap-3
                        ${isSelected 
                          ? 'bg-slate-100 dark:bg-slate-800 text-primary font-bold' 
                          : 'text-muted hover:bg-slate-50 dark:hover:bg-slate-800/30 hover:text-text font-medium'
                        }
                      `}
                    >
                      {isSelected ? (
                        <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                      ) : (
                        <Circle className="w-4 h-4 text-slate-400 shrink-0 group-hover:text-slate-500" />
                      )}
                      <span className="truncate">{topic}</span>
                      <span className="ml-auto text-xs text-muted/50 font-normal">{topicProblems.length}</span>
                    </button>
                    <button 
                      onClick={() => toggleTopicExpand(topic)}
                      className="p-2 text-muted hover:text-text rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
                    >
                        {isExpanded ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                    </button>
                </div>

                {/* Nested Problems List */}
                {isExpanded && (
                    <div className="ml-4 pl-4 border-l border-slate-200 dark:border-slate-800 mt-1 space-y-0.5 animate-in slide-in-from-top-2 duration-200">
                        {topicProblems.map(prob => {
                            const isProbSelected = currentProblemId === prob.id;
                            return (
                                <button
                                    key={prob.id}
                                    onClick={() => {
                                        onSelectProblem(prob.id);
                                        // Only close sidebar on mobile if selecting a problem
                                        if (window.innerWidth < 1024) onClose();
                                    }}
                                    className={`
                                        w-full text-left px-3 py-2 rounded-md text-xs transition-colors flex items-start gap-2
                                        ${isProbSelected
                                            ? 'bg-primary/10 text-primary font-semibold'
                                            : 'text-slate-500 dark:text-slate-400 hover:text-text hover:bg-slate-50 dark:hover:bg-slate-800/50'
                                        }
                                    `}
                                >
                                    <Hash className="w-3 h-3 mt-0.5 opacity-50 shrink-0" />
                                    <span className="truncate leading-tight">{prob.title}</span>
                                </button>
                            );
                        })}
                    </div>
                )}
              </div>
            );
          })}
        </div>
      </aside>
    </>
  );
};

export default Sidebar;