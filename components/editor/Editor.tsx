
import React, { useState, useEffect } from 'react';
import { Page, Block as BlockInterface, BlockType } from '../../types';
import { Block } from './Block';
import { BoardView } from './BoardView';
import { Sparkles, FileText, Kanban, MoreHorizontal, Star, MessageSquare } from 'lucide-react';
import { PageMenu } from './PageMenu';
import clsx from 'clsx';

interface EditorProps {
  page: Page;
  onUpdatePage: (updatedPage: Page) => void;
  onDeletePage: (id: string) => void;
  onOpenAI: () => void;
}

// Simple ID generator
const generateId = () => Math.random().toString(36).substr(2, 9);

export const Editor: React.FC<EditorProps> = ({ page, onUpdatePage, onDeletePage, onOpenAI }) => {
  const [focusedBlockId, setFocusedBlockId] = useState<string | null>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Default block if empty in Doc view
  useEffect(() => {
    if (page.blocks.length === 0 && (!page.viewType || page.viewType === 'doc')) {
      addBlock('text');
    }
  }, [page.id]);

  const updateBlock = (id: string, content: string) => {
    if (page.locked) return;
    const newBlocks = page.blocks.map(b => 
      b.id === id ? { ...b, content } : b
    );
    onUpdatePage({ ...page, blocks: newBlocks });
  };

  const updateBlockProperties = (id: string, properties: any) => {
    if (page.locked) return;
    const newBlocks = page.blocks.map(b => 
      b.id === id ? { ...b, properties: { ...b.properties, ...properties } } : b
    );
    onUpdatePage({ ...page, blocks: newBlocks });
  };

  const addBlock = (type: BlockType = 'text', properties: any = {}, afterId?: string) => {
    if (page.locked) return;
    const newBlock: BlockInterface = { 
        id: generateId(), 
        type, 
        content: '', 
        properties: { ...properties } 
    };
    
    let newBlocks = [...page.blocks];
    if (afterId) {
      const index = newBlocks.findIndex(b => b.id === afterId);
      newBlocks.splice(index + 1, 0, newBlock);
    } else {
      newBlocks.push(newBlock);
    }
    
    onUpdatePage({ ...page, blocks: newBlocks });
    setFocusedBlockId(newBlock.id);
  };

  const removeBlock = (id: string) => {
    if (page.locked) return;
    const index = page.blocks.findIndex(b => b.id === id);
    if (index > 0) {
      setFocusedBlockId(page.blocks[index - 1].id);
    }
    const newBlocks = page.blocks.filter(b => b.id !== id);
    onUpdatePage({ ...page, blocks: newBlocks });
  };

  const handleKeyDown = (e: React.KeyboardEvent, id: string) => {
    if (page.locked) return;
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      const currentBlock = page.blocks.find(b => b.id === id);
      
      // Slash command check
      if (currentBlock && currentBlock.content === '/') {
          updateBlock(id, ''); 
      }

      // Check if Todo
      if (currentBlock?.type === 'todo') {
         addBlock('todo', {}, id);
         return;
      }
      addBlock('text', {}, id);
    }

    if (e.key === 'Backspace') {
      const currentBlock = page.blocks.find(b => b.id === id);
      if (currentBlock?.content === '' && page.blocks.length > 1) {
        e.preventDefault();
        removeBlock(id);
      }
    }

    if (e.key === 'ArrowUp') {
      const index = page.blocks.findIndex(b => b.id === id);
      if (index > 0) {
        e.preventDefault();
        setFocusedBlockId(page.blocks[index - 1].id);
      }
    }

    if (e.key === 'ArrowDown') {
      const index = page.blocks.findIndex(b => b.id === id);
      if (index < page.blocks.length - 1) {
        e.preventDefault();
        setFocusedBlockId(page.blocks[index + 1].id);
      }
    }

    // Slash command simulation
    if (e.key === ' ' && page.blocks.find(b=>b.id===id)?.content.startsWith('/')) {
        const block = page.blocks.find(b=>b.id===id);
        if(!block) return;
        const cmd = block.content.trim();
        if(cmd === '/h1') { e.preventDefault(); changeType(id, 'h1'); updateBlock(id, ''); }
        if(cmd === '/h2') { e.preventDefault(); changeType(id, 'h2'); updateBlock(id, ''); }
        if(cmd === '/todo') { e.preventDefault(); changeType(id, 'todo'); updateBlock(id, ''); }
        if(cmd === '/code') { e.preventDefault(); changeType(id, 'code'); updateBlock(id, ''); }
        if(cmd === '/quote') { e.preventDefault(); changeType(id, 'quote'); updateBlock(id, ''); }
        if(cmd === '/div') { e.preventDefault(); changeType(id, 'divider'); updateBlock(id, ''); addBlock('text', {}, id); }
        if(cmd === '/ai') { e.preventDefault(); updateBlock(id, ''); onOpenAI(); }
    }
  };

  const changeType = (id: string, type: BlockType) => {
    if (page.locked) return;
    const newBlocks = page.blocks.map(b => 
      b.id === id ? { ...b, type } : b
    );
    onUpdatePage({ ...page, blocks: newBlocks });
  };

  const toggleTodo = (id: string) => {
    if (page.locked) return;
    const newBlocks = page.blocks.map(b => 
      b.id === id ? { ...b, checked: !b.checked } : b
    );
    onUpdatePage({ ...page, blocks: newBlocks });
  };

  const setView = (type: 'doc' | 'board') => {
    onUpdatePage({ ...page, viewType: type });
  };

  const currentView = page.viewType || 'doc';

  // Dynamic Styles
  const containerClass = clsx(
    "mx-auto h-full overflow-y-auto pb-32 transition-all duration-300",
    page.fullWidth ? "max-w-[95%] px-4" : "max-w-4xl px-12",
    page.smallText ? "text-sm" : "text-base",
    {
      'font-sans': !page.fontStyle || page.fontStyle === 'default',
      'font-serif': page.fontStyle === 'serif',
      'font-mono': page.fontStyle === 'mono',
    }
  );

  return (
    <div className="flex flex-col h-full relative">
        {/* Page Top Bar */}
        <div className="h-12 px-4 flex items-center justify-between sticky top-0 bg-white/95 backdrop-blur z-20 border-b border-transparent hover:border-slate-100 transition-colors">
             <div className="flex items-center gap-2 text-sm text-slate-500">
                <span>{page.icon}</span>
                <span className="truncate max-w-[200px]">{page.title || 'Untitled'}</span>
                {page.locked && <span className="text-xs bg-slate-100 px-1.5 rounded text-slate-500">Locked</span>}
             </div>
             
             <div className="flex items-center gap-1">
                 <button className="p-1.5 hover:bg-slate-100 rounded text-slate-400 hover:text-slate-600 transition-colors">
                     <MessageSquare size={18} />
                 </button>
                 <button className="p-1.5 hover:bg-slate-100 rounded text-slate-400 hover:text-slate-600 transition-colors">
                     <Star size={18} />
                 </button>
                 <button 
                    onClick={() => setIsMenuOpen(true)}
                    className="p-1.5 hover:bg-slate-100 rounded text-slate-400 hover:text-slate-600 transition-colors relative"
                 >
                     <MoreHorizontal size={18} />
                 </button>
             </div>
        </div>

        {/* Page Menu Component */}
        <PageMenu 
            page={page} 
            isOpen={isMenuOpen} 
            onClose={() => setIsMenuOpen(false)} 
            onUpdate={(updates) => onUpdatePage({ ...page, ...updates })}
            onDelete={() => {
                setIsMenuOpen(false);
                onDeletePage(page.id);
            }}
        />

        {/* Content Area */}
        <div className="flex-1 overflow-hidden relative">
            {currentView === 'doc' ? (
                 <div className={containerClass}>
                    {/* Header Controls */}
                    <div className="pt-12 pb-8 group flex items-start gap-4">
                         <div className="text-6xl hover:bg-slate-100 p-2 rounded-xl cursor-pointer select-none transition-colors">
                            {page.icon}
                        </div>
                        <div className="flex-1 pt-2 space-y-4">
                            <input 
                                type="text" 
                                value={page.title}
                                disabled={page.locked}
                                onChange={(e) => onUpdatePage({ ...page, title: e.target.value })}
                                className="text-4xl font-bold text-slate-900 placeholder:text-slate-300 w-full outline-none bg-transparent"
                                placeholder="Untitled"
                            />
                            {/* View Switcher Inline */}
                            <div className="flex gap-4 text-sm text-slate-400 border-b border-slate-100 pb-2">
                                <button className="text-slate-800 font-medium border-b-2 border-slate-900 pb-2 -mb-2.5">
                                    Document
                                </button>
                                <button 
                                    onClick={() => setView('board')} 
                                    className="hover:text-slate-600 transition-colors"
                                >
                                    Board View
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Blocks */}
                    <div className="space-y-1">
                        {page.blocks.map(block => (
                            <Block 
                                key={block.id} 
                                block={block} 
                                onChange={updateBlock}
                                onKeyDown={handleKeyDown}
                                onFocus={setFocusedBlockId}
                                isFocused={focusedBlockId === block.id}
                                onToggleTodo={toggleTodo}
                            />
                        ))}
                        <div 
                            className="h-32 cursor-text" 
                            onClick={() => {
                                if(page.blocks.length > 0 || page.locked) return;
                                addBlock('text');
                            }}
                        />
                    </div>
                 </div>
            ) : (
                <div className="h-full flex flex-col">
                    <div className="px-8 pt-4 pb-2 flex items-center justify-between border-b border-slate-100">
                        <div className="flex gap-2">
                             <button 
                                onClick={() => setView('doc')}
                                className={clsx(
                                    "flex items-center gap-2 px-3 py-1.5 rounded text-sm font-medium transition-all",
                                    "text-slate-500 hover:text-slate-700"
                                )}
                            >
                                <FileText size={16} />
                                Doc
                            </button>
                            <button 
                                onClick={() => setView('board')}
                                className={clsx(
                                    "flex items-center gap-2 px-3 py-1.5 rounded text-sm font-medium transition-all",
                                    "bg-white text-slate-900 shadow-sm border border-slate-200"
                                )}
                            >
                                <Kanban size={16} />
                                Planner
                            </button>
                        </div>
                    </div>
                    <BoardView 
                        blocks={page.blocks}
                        onUpdateBlock={updateBlock}
                        onUpdateProperties={updateBlockProperties}
                        onAddBlock={(type, props) => addBlock(type, props)}
                    />
                </div>
            )}
        </div>

        {/* AI Floating Trigger */}
        <button 
            onClick={onOpenAI}
            className="fixed bottom-8 right-8 bg-white border border-slate-200 shadow-xl rounded-full p-4 text-purple-600 hover:text-purple-700 hover:scale-105 transition-all z-20 flex items-center gap-2 font-semibold"
        >
            <Sparkles size={20} className="fill-purple-100" />
            <span className="hidden md:inline">Ask AI</span>
        </button>
    </div>
  );
};
