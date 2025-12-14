import React, { useRef, useEffect } from 'react';
import { Block as BlockType } from '../../types';
import clsx from 'clsx';
import { GripVertical, CheckSquare, Square, Pencil } from 'lucide-react';
import { SimpleMarkdown } from '../SimpleMarkdown';

interface BlockProps {
  block: BlockType;
  onChange: (id: string, content: string) => void;
  onKeyDown: (e: React.KeyboardEvent, id: string) => void;
  onFocus: (id: string) => void;
  isFocused: boolean;
  onToggleTodo?: (id: string) => void;
}

export const Block: React.FC<BlockProps> = ({ 
  block, 
  onChange, 
  onKeyDown, 
  onFocus, 
  isFocused,
  onToggleTodo
}) => {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, [block.content, isFocused]); // Resize when content changes or when we switch to edit mode

  useEffect(() => {
    if (isFocused && textareaRef.current) {
      textareaRef.current.focus();
    }
  }, [isFocused]);

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    onChange(block.id, e.target.value);
  };

  // Logic to show preview instead of textarea
  // Show preview if:
  // 1. Block type is 'code' (used for tables/code)
  // 2. Not focused
  // 3. Has content
  const showPreview = block.type === 'code' && !isFocused && block.content.trim().length > 0;

  const renderContent = () => {
    if (showPreview) {
      return (
        <div 
          onClick={(e) => {
             e.stopPropagation();
             onFocus(block.id);
          }}
          className="relative group/preview cursor-text"
        >
            <div className="absolute -top-3 right-0 opacity-0 group-hover/preview:opacity-100 transition-opacity z-10">
                 <div className="bg-slate-800 text-white text-xs px-2 py-1 rounded flex items-center gap-1 shadow-sm">
                    <Pencil size={10} />
                    Edit
                 </div>
            </div>
            <div className="pointer-events-none">
                <SimpleMarkdown content={block.content} />
            </div>
        </div>
      );
    }

    const baseClasses = "w-full bg-transparent resize-none outline-none leading-relaxed text-slate-800 placeholder:text-slate-300";
    
    // Style variations based on block type
    let styles = "text-base";
    let prefix = null;

    switch (block.type) {
      case 'h1':
        styles = "text-3xl font-bold mt-6 mb-2 text-slate-900";
        break;
      case 'h2':
        styles = "text-2xl font-semibold mt-5 mb-2 text-slate-800";
        break;
      case 'h3':
        styles = "text-xl font-semibold mt-4 mb-2 text-slate-800";
        break;
      case 'quote':
        styles = "text-lg text-slate-600 border-l-4 border-slate-300 pl-4 py-1 italic";
        break;
      case 'code':
        styles = "font-mono text-sm bg-slate-100 p-3 rounded-md text-slate-700 min-h-[3rem]";
        break;
      case 'bullet':
        prefix = <span className="mr-2 text-xl leading-relaxed text-slate-800">•</span>;
        break;
      case 'todo':
        prefix = (
          <button 
            onClick={() => onToggleTodo && onToggleTodo(block.id)}
            className="mr-2 mt-1 text-slate-400 hover:text-blue-500 transition-colors"
            contentEditable={false}
            tabIndex={-1}
          >
            {block.checked ? (
              <CheckSquare size={18} className="text-blue-500" />
            ) : (
              <Square size={18} />
            )}
          </button>
        );
        styles = block.checked ? "text-slate-400 line-through decoration-slate-300" : "";
        break;
      case 'divider':
        return <hr className="my-4 border-t border-slate-200" />;
      default:
        styles = "min-h-[1.5rem]"; // Text
    }

    return (
      <div className="flex items-start group relative">
        {/* Handle for drag (visual only for now) */}
        <div className="absolute -left-8 top-1 opacity-0 group-hover:opacity-100 p-0.5 text-slate-300 hover:text-slate-500 hover:bg-slate-100 rounded cursor-grab transition-all select-none">
            <GripVertical size={16} />
        </div>

        {prefix}
        
        <textarea
          ref={textareaRef}
          rows={1}
          value={block.content}
          onChange={handleChange}
          onKeyDown={(e) => onKeyDown(e, block.id)}
          onFocus={() => onFocus(block.id)}
          className={clsx(baseClasses, styles)}
          placeholder={block.type === 'text' ? "Type '/' for commands" : block.type === 'code' ? "Paste code or Markdown table..." : `Heading ${block.type.replace('h', '')}`}
          spellCheck={false}
        />
      </div>
    );
  };

  return (
    <div className="py-1 px-2 -ml-2 rounded hover:bg-slate-50/50 transition-colors">
      {renderContent()}
    </div>
  );
};