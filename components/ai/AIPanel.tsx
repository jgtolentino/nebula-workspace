
import React, { useState, useEffect, useRef } from 'react';
import { X, Send, Sparkles, Loader2, Bot, User, Globe, Search, PenTool, CheckSquare, ArrowUp, Paperclip } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";
import { Page } from '../../types';
import clsx from 'clsx';

interface AIPanelProps {
  isOpen: boolean;
  onClose: () => void;
  activePage: Page;
}

interface Message {
  role: 'user' | 'model';
  text: string;
}

export const AIPanel: React.FC<AIPanelProps> = ({ isOpen, onClose, activePage }) => {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const handleSend = async (textOverride?: string) => {
    const textToSend = textOverride || input;
    if (!textToSend.trim() || !process.env.API_KEY) return;
    
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: textToSend }]);
    setLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const context = `CURRENT PAGE TITLE: ${activePage.title}\nCURRENT PAGE CONTENT:\n${activePage.blocks.map(b => b.content).join('\n')}`;
      
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        config: {
            systemInstruction: "You are a helpful AI assistant inside a Notion-like workspace called Nebula. Be concise, helpful, and format your answers with Markdown."
        },
        contents: [
            { role: 'user', parts: [{ text: `Context:\n${context}\n\nUser Query: ${textToSend}` }] }
        ]
      });
      
      const text = response.text || "I couldn't generate a response.";
      setMessages(prev => [...prev, { role: 'model', text }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'model', text: "Sorry, I encountered an error. Please check your API key." }]);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed bottom-24 right-8 w-[440px] bg-white rounded-2xl shadow-2xl border border-slate-200 z-50 flex flex-col overflow-hidden max-h-[70vh] animate-in slide-in-from-bottom-4 duration-200">
      
      {/* Header / Title */}
      <div className="px-4 py-3 border-b border-slate-50 flex items-center justify-between">
         <div className="flex items-center gap-2 text-sm font-medium text-slate-500">
            <span className="flex items-center gap-1">New AI chat <ArrowUp size={12} className="rotate-180"/></span>
         </div>
         <div className="flex items-center gap-2">
            <button className="p-1 hover:bg-slate-100 rounded text-slate-400">
                <Paperclip size={16} />
            </button>
             <button onClick={onClose} className="p-1 hover:bg-slate-100 rounded text-slate-400">
                <X size={16} />
            </button>
         </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto p-6 bg-white min-h-[300px]">
        {messages.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full space-y-8 py-8">
                <div className="w-16 h-16 bg-white border border-slate-100 shadow-sm rounded-full flex items-center justify-center text-3xl mb-2">
                    <span className="font-serif italic">AI</span>
                </div>
                <h2 className="text-xl font-semibold text-slate-900">How can I help you today?</h2>
                
                <div className="w-full space-y-2">
                    <ActionRow icon={Sparkles} label="Personalize your Nebula AI" badge="New" onClick={() => handleSend("Personalize my experience")} />
                    <ActionRow icon={Globe} label="Translate this page" onClick={() => handleSend("Translate this page context")} />
                    <ActionRow icon={Search} label="Analyze for insights" badge="New" onClick={() => handleSend("Analyze this page for key insights")} />
                    <ActionRow icon={CheckSquare} label="Create a task tracker" badge="New" onClick={() => handleSend("Create a task tracker based on this content")} />
                </div>
            </div>
        ) : (
            <div className="space-y-6">
                {messages.map((msg, idx) => (
                    <div key={idx} className={clsx("flex gap-3", msg.role === 'user' ? "flex-row-reverse" : "")}>
                         <div className={clsx(
                             "w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 border shadow-sm",
                             msg.role === 'model' ? "bg-white text-purple-600 border-purple-100" : "bg-slate-100 text-slate-600 border-slate-200"
                         )}>
                             {msg.role === 'model' ? <Sparkles size={16}/> : <User size={16}/>}
                         </div>
                         <div className={clsx(
                             "p-3 rounded-2xl text-sm leading-relaxed max-w-[85%] shadow-sm",
                             msg.role === 'user' ? "bg-blue-600 text-white" : "bg-white border border-slate-100 text-slate-800"
                         )}>
                             {msg.text}
                         </div>
                    </div>
                ))}
                {loading && (
                    <div className="flex gap-3">
                         <div className="w-8 h-8 rounded-full bg-white border border-purple-100 text-purple-600 flex items-center justify-center flex-shrink-0 shadow-sm">
                             <Sparkles size={16}/>
                         </div>
                         <div className="flex items-center gap-2 p-3 bg-white border border-slate-100 rounded-2xl shadow-sm">
                             <Loader2 size={16} className="animate-spin text-purple-500"/>
                             <span className="text-sm text-slate-500">Thinking...</span>
                         </div>
                    </div>
                )}
                <div ref={messagesEndRef} />
            </div>
        )}
      </div>

      {/* Input Area */}
      <div className="p-4 bg-white border-t border-slate-100">
        <div className="relative bg-white border border-slate-200 rounded-2xl shadow-sm focus-within:ring-2 focus-within:ring-purple-100 focus-within:border-purple-300 transition-all">
            <textarea 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                    if(e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        handleSend();
                    }
                }}
                placeholder="Ask, search, or make anything..."
                className="w-full px-4 py-3 bg-transparent outline-none text-sm resize-none max-h-32 rounded-2xl"
                rows={1}
            />
            <div className="flex items-center justify-between px-3 pb-2 pt-1">
                 <div className="flex items-center gap-2">
                     <button className="flex items-center gap-1 px-2 py-1 hover:bg-slate-100 rounded text-xs text-slate-500 font-medium transition-colors">
                         <Paperclip size={12}/>
                         Auto
                     </button>
                     <button className="flex items-center gap-1 px-2 py-1 hover:bg-slate-100 rounded text-xs text-slate-500 font-medium transition-colors">
                         <Globe size={12}/>
                         All sources
                     </button>
                 </div>
                 <div className="flex items-center gap-2">
                     <div className="flex items-center gap-1 text-xs text-blue-600 font-medium bg-blue-50 px-2 py-1 rounded">
                        <CheckSquare size={12} className="fill-blue-600 text-white"/>
                        Edits
                     </div>
                     <button 
                        onClick={() => handleSend()}
                        disabled={!input.trim() || loading}
                        className="w-8 h-8 flex items-center justify-center bg-slate-900 text-white rounded-full disabled:opacity-30 hover:bg-slate-800 transition-colors"
                     >
                         <ArrowUp size={16} />
                     </button>
                 </div>
            </div>
        </div>
      </div>
    </div>
  );
};

const ActionRow = ({ icon: Icon, label, badge, onClick }: any) => (
    <button onClick={onClick} className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-slate-50 rounded-lg transition-colors group text-left">
        <Icon size={18} className="text-slate-400 group-hover:text-slate-600" />
        <span className="flex-1 text-sm text-slate-700 font-medium">{label}</span>
        {badge && (
            <span className="px-1.5 py-0.5 bg-purple-100 text-purple-700 text-[10px] font-bold rounded uppercase">
                {badge}
            </span>
        )}
    </button>
);
