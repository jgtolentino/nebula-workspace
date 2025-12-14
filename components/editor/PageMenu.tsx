
import React from 'react';
import { Page } from '../../types';
import { 
  Type, 
  Copy, 
  CopyPlus, 
  ArrowRightToLine, 
  Trash2, 
  Minimize2, 
  Maximize2, 
  Settings2, 
  Lock, 
  Unlock, 
  MessageSquare, 
  Languages, 
  Download, 
  Upload, 
  History, 
  Clock, 
  RefreshCw,
  Search,
  Check
} from 'lucide-react';
import clsx from 'clsx';

interface PageMenuProps {
  page: Page;
  onUpdate: (updates: Partial<Page>) => void;
  onDelete: () => void;
  isOpen: boolean;
  onClose: () => void;
}

export const PageMenu: React.FC<PageMenuProps> = ({ page, onUpdate, onDelete, isOpen, onClose }) => {
  if (!isOpen) return null;

  const fontOptions = [
    { id: 'default', label: 'Default', class: 'font-sans' },
    { id: 'serif', label: 'Serif', class: 'font-serif' },
    { id: 'mono', label: 'Mono', class: 'font-mono' },
  ];

  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 z-40" onClick={onClose} />

      {/* Menu Dropdown */}
      <div className="absolute right-4 top-14 w-64 bg-white rounded-xl shadow-xl border border-slate-200 z-50 flex flex-col text-slate-700 max-h-[85vh] overflow-y-auto animate-in fade-in zoom-in-95 duration-100">
        
        {/* Search Input */}
        <div className="p-2 border-b border-slate-100">
          <div className="relative">
            <Search size={14} className="absolute left-2 top-2 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search actions..." 
              className="w-full pl-8 pr-2 py-1.5 text-sm bg-slate-50 border border-slate-200 rounded focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
            />
          </div>
        </div>

        {/* Typography Selection */}
        <div className="p-2 flex justify-between border-b border-slate-100">
          {fontOptions.map((font) => (
            <button
              key={font.id}
              onClick={() => onUpdate({ fontStyle: font.id as any })}
              className={clsx(
                "flex-1 flex flex-col items-center justify-center p-2 rounded hover:bg-slate-100 transition-colors gap-1",
                page.fontStyle === font.id || (!page.fontStyle && font.id === 'default') ? "text-blue-600 bg-blue-50" : "text-slate-500"
              )}
            >
              <span className={clsx("text-lg", font.class)}>Ag</span>
              <span className="text-[10px] font-medium uppercase tracking-wide">{font.label}</span>
            </button>
          ))}
        </div>

        {/* Primary Actions */}
        <div className="py-1 border-b border-slate-100">
          <MenuAction icon={Copy} label="Copy link" shortcut="⌘L" onClick={() => {}} />
          <MenuAction icon={CopyPlus} label="Duplicate" shortcut="⌘D" onClick={() => {}} />
          <MenuAction icon={ArrowRightToLine} label="Move to" shortcut="⌘⇧P" onClick={() => {}} />
          <MenuAction icon={Trash2} label="Move to Trash" className="text-red-600 hover:bg-red-50" onClick={onDelete} />
        </div>

        {/* Toggles */}
        <div className="py-1 border-b border-slate-100">
          <ToggleAction 
            icon={Minimize2} 
            label="Small text" 
            checked={!!page.smallText} 
            onChange={(v) => onUpdate({ smallText: v })} 
          />
          <ToggleAction 
            icon={Maximize2} 
            label="Full width" 
            checked={!!page.fullWidth} 
            onChange={(v) => onUpdate({ fullWidth: v })} 
          />
          <MenuAction icon={Settings2} label="Customize page" onClick={() => {}} />
        </div>

        {/* Security / Tools */}
        <div className="py-1 border-b border-slate-100">
          <ToggleAction 
            icon={page.locked ? Lock : Unlock} 
            label="Lock page" 
            checked={!!page.locked} 
            onChange={(v) => onUpdate({ locked: v })} 
          />
          <MenuAction icon={MessageSquare} label="Suggest edits" onClick={() => {}} />
          <MenuAction icon={Languages} label="Translate" onClick={() => {}} />
        </div>

        {/* Import/Export */}
        <div className="py-1 border-b border-slate-100">
          <MenuAction icon={Upload} label="Import" onClick={() => {}} />
          <MenuAction icon={Download} label="Export" onClick={() => {}} />
        </div>

        {/* Meta */}
        <div className="py-1">
          <MenuAction icon={RefreshCw} label="Turn into wiki" onClick={() => {}} />
          <MenuAction icon={Clock} label="Updates & analytics" onClick={() => {}} />
          <MenuAction icon={History} label="Version history" onClick={() => {}} />
        </div>

        {/* Footer info */}
        <div className="p-3 text-xs text-slate-400 border-t border-slate-100">
            <p>Word count: {page.blocks.reduce((acc, b) => acc + b.content.split(' ').length, 0)} words</p>
            <p className="mt-1">Last edited by You</p>
            <p>{new Date(page.updatedAt).toLocaleString()}</p>
        </div>
      </div>
    </>
  );
};

const MenuAction = ({ icon: Icon, label, shortcut, className, onClick }: any) => (
  <button 
    onClick={onClick}
    className={clsx("w-full flex items-center gap-3 px-3 py-1.5 text-sm hover:bg-slate-100 transition-colors text-left", className)}
  >
    <Icon size={16} className="opacity-70" />
    <span className="flex-1">{label}</span>
    {shortcut && <span className="text-xs text-slate-400 font-mono">{shortcut}</span>}
  </button>
);

const ToggleAction = ({ icon: Icon, label, checked, onChange }: any) => (
  <div className="w-full flex items-center justify-between px-3 py-1.5 text-sm hover:bg-slate-100 transition-colors cursor-pointer" onClick={(e) => {
    e.stopPropagation();
    onChange(!checked);
  }}>
    <div className="flex items-center gap-3">
      <Icon size={16} className="opacity-70" />
      <span>{label}</span>
    </div>
    <div className={clsx("w-8 h-4 rounded-full relative transition-colors", checked ? "bg-blue-500" : "bg-slate-300")}>
      <div className={clsx("absolute top-0.5 w-3 h-3 bg-white rounded-full transition-all shadow-sm", checked ? "left-4.5" : "left-0.5")} style={{ left: checked ? '18px' : '2px' }}/>
    </div>
  </div>
);
