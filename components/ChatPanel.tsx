import React, { useState, useEffect, useRef } from 'react';
import { Send, X, Bot, User, Loader2 } from 'lucide-react';
import { ChatMessage } from '../types';
import { createChatSession } from '../services/geminiService';
import { CardContent } from '../types';
import ReactMarkdown from 'react-markdown';

interface ChatPanelProps {
  problemTitle: string;
  context: CardContent | null;
  isOpen: boolean;
  onClose: () => void;
}

const ChatPanel: React.FC<ChatPanelProps> = ({ problemTitle, context, isOpen, onClose }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isSending, setIsSending] = useState(false);
  const chatSessionRef = useRef<any>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Initialize chat when problem changes
  useEffect(() => {
    if (isOpen && problemTitle) {
      setMessages([{
        id: 'intro',
        role: 'model',
        text: `Hi! I'm here to help you understand "${problemTitle}". Ask me anything about the logic, complexity, or edge cases!`
      }]);
      try {
        chatSessionRef.current = createChatSession(problemTitle, context || undefined);
      } catch (e) {
        console.error("Failed to init chat", e);
      }
    }
  }, [problemTitle, isOpen, context]);

  // Auto-scroll
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || !chatSessionRef.current) return;

    const userMsg: ChatMessage = { id: Date.now().toString(), role: 'user', text: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsSending(true);

    try {
      const result = await chatSessionRef.current.sendMessage({ message: userMsg.text });
      const responseText = result.text;
      
      setMessages(prev => [...prev, {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: responseText
      }]);
    } catch (error) {
      setMessages(prev => [...prev, {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: "Sorry, I encountered an error. Please try again.",
        isError: true
      }]);
    } finally {
      setIsSending(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-y-0 right-0 z-50 w-full sm:w-96 bg-surface border-l border-slate-700/50 shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">
      
      {/* Header */}
      <div className="p-4 border-b border-slate-700/50 flex justify-between items-center bg-slate-800/50">
        <h3 className="font-bold flex items-center gap-2">
          <Bot className="w-5 h-5 text-primary" />
          Gemini Tutor
        </h3>
        <button onClick={onClose} className="p-1 hover:bg-slate-700 rounded-full transition-colors">
          <X className="w-5 h-5 text-muted hover:text-text" />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-background" ref={scrollRef}>
        {messages.map((msg) => (
          <div key={msg.id} className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${msg.role === 'model' ? 'bg-primary/20 text-primary' : 'bg-accent/20 text-accent'}`}>
              {msg.role === 'model' ? <Bot className="w-4 h-4" /> : <User className="w-4 h-4" />}
            </div>
            <div 
              className={`
                max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed
                ${msg.role === 'user' 
                  ? 'bg-primary text-white rounded-tr-sm' 
                  : 'bg-surface border border-slate-700/50 text-text rounded-tl-sm'
                }
                ${msg.isError ? 'bg-red-900/20 text-red-400 border-red-800' : ''}
              `}
            >
              {msg.role === 'model' ? (
                <ReactMarkdown 
                    components={{
                        code({node, className, children, ...props}) {
                            return <code className={`${className} bg-slate-950 px-1 py-0.5 rounded text-xs`} {...props}>{children}</code>
                        }
                    }}
                >
                    {msg.text}
                </ReactMarkdown>
              ) : (
                msg.text
              )}
            </div>
          </div>
        ))}
        {isSending && (
          <div className="flex gap-3">
             <div className="w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center">
                <Bot className="w-4 h-4" />
             </div>
             <div className="bg-surface border border-slate-700/50 px-4 py-3 rounded-2xl rounded-tl-sm flex items-center gap-2">
                <Loader2 className="w-4 h-4 animate-spin text-muted" />
                <span className="text-xs text-muted">Thinking...</span>
             </div>
          </div>
        )}
      </div>

      {/* Input */}
      <div className="p-4 border-t border-slate-700/50 bg-surface">
        <form 
            onSubmit={(e) => { e.preventDefault(); handleSend(); }}
            className="relative"
        >
            <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about this problem..."
                className="w-full bg-background border border-slate-700 text-text rounded-xl pl-4 pr-12 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50 placeholder:text-muted"
            />
            <button 
                type="submit"
                disabled={!input.trim() || isSending}
                className="absolute right-2 top-2 p-1.5 bg-primary text-white rounded-lg hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
                <Send className="w-4 h-4" />
            </button>
        </form>
      </div>

    </div>
  );
};

export default ChatPanel;