
import React, { useState } from 'react';
import { Teamspace, Page } from '../types';
import { 
  ChevronRight, 
  ChevronDown, 
  Plus, 
  Settings, 
  Search, 
  FileText,
  Lock,
  Globe,
  Users,
  MoreHorizontal
} from 'lucide-react';
import clsx from 'clsx';

interface SidebarProps {
  teamspaces: Teamspace[];
  activePageId: string | null;
  onSelectPage: (pageId: string) => void;
  onAddPage: (teamspaceId: string) => void;
  onOpenSettings: (teamspaceId: string) => void;
  isOpen: boolean;
  onCloseMobile: () => void;
}

interface TeamspaceItemProps {
  teamspace: Teamspace;
  activePageId: string | null;
  onSelectPage: (id: string) => void;
  onAddPage: (id: string) => void;
  onOpenSettings: (id: string) => void;
}

const TeamspaceItem: React.FC<TeamspaceItemProps> = ({ 
  teamspace, 
  activePageId, 
  onSelectPage,
  onAddPage,
  onOpenSettings
}) => {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="mb-4">
      <div 
        className="flex items-center justify-between px-3 py-1 group hover:bg-slate-800/50 rounded-md cursor-pointer text-slate-400 hover:text-slate-200 transition-colors"
      >
        <div 
            className="flex items-center gap-1.5 flex-1 min-w-0"
            onClick={() => setCollapsed(!collapsed)}
        >
          {collapsed ? <ChevronRight size={14} /> : <ChevronDown size={14} />}
          <span className="text-xs font-semibold uppercase tracking-wider truncate">{teamspace.name}</span>
          {teamspace.type === 'private' && <Lock size={10} className="ml-1 opacity-70"/>}
          {teamspace.type === 'closed' && <Users size={10} className="ml-1 opacity-70"/>}
        </div>
        
        <div className="flex items-center opacity-0 group-hover:opacity-100 transition-opacity">
            <button 
              onClick={(e) => {
                e.stopPropagation();
                onOpenSettings(teamspace.id);
              }}
              className="p-0.5 hover:bg-slate-700 rounded text-slate-400 hover:text-white mr-1"
              title="Teamspace settings"
            >
              <MoreHorizontal size={14} />
            </button>
            <button 
              onClick={(e) => {
                e.stopPropagation();
                onAddPage(teamspace.id);
              }}
              className="p-0.5 hover:bg-slate-700 rounded text-slate-400 hover:text-white"
              title="Add page"
            >
              <Plus size={14} />
            </button>
        </div>
      </div>
      
      {!collapsed && (
        <div className="mt-1 space-y-0.5">
          {teamspace.pages.map(page => (
            <button
              key={page.id}
              onClick={() => onSelectPage(page.id)}
              className={clsx(
                "w-full flex items-center gap-2.5 px-3 py-1.5 text-sm rounded-md transition-colors text-left pl-6",
                activePageId === page.id
                  ? "bg-slate-800 text-blue-400 font-medium"
                  : "text-slate-400 hover:bg-slate-800/30 hover:text-slate-200"
              )}
            >
              <span className="text-base leading-none">{page.icon}</span>
              <span className="truncate">{page.title}</span>
            </button>
          ))}
          {teamspace.pages.length === 0 && (
            <div className="px-3 py-1 text-xs text-slate-600 pl-6 italic">
              No pages inside
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export const Sidebar: React.FC<SidebarProps> = ({ 
  teamspaces, 
  activePageId, 
  onSelectPage, 
  onAddPage,
  onOpenSettings,
  isOpen, 
  onCloseMobile 
}) => {
  return (
    <div
      className={clsx(
        "fixed inset-y-0 left-0 z-50 w-64 bg-[#1F2329] text-slate-300 flex flex-col transition-transform duration-300 ease-in-out lg:static lg:translate-x-0 border-r border-black/10 shadow-xl lg:shadow-none",
        isOpen ? "translate-x-0" : "-translate-x-full"
      )}
    >
      {/* Header */}
      <div className="flex h-12 items-center px-4 border-b border-slate-700/50 hover:bg-slate-800/50 transition-colors cursor-pointer select-none">
        <div className="w-5 h-5 bg-gradient-to-br from-blue-500 to-purple-600 rounded flex items-center justify-center mr-2 shadow-sm">
          <span className="text-[10px] font-bold text-white">N</span>
        </div>
        <span className="font-medium text-sm text-slate-200">Nebula Workspace</span>
        <button onClick={onCloseMobile} className="lg:hidden ml-auto text-slate-400">
          ✕
        </button>
      </div>

      {/* Quick Actions */}
      <div className="px-2 py-3 space-y-0.5">
        <div className="flex items-center gap-2 px-2 py-1.5 text-sm text-slate-400 hover:bg-slate-800/50 hover:text-slate-200 rounded-md cursor-pointer transition-colors">
          <Search size={16} />
          <span>Search</span>
          <span className="ml-auto text-xs bg-slate-800 px-1.5 py-0.5 rounded text-slate-500 border border-slate-700">⌘K</span>
        </div>
        <div className="flex items-center gap-2 px-2 py-1.5 text-sm text-slate-400 hover:bg-slate-800/50 hover:text-slate-200 rounded-md cursor-pointer transition-colors">
          <Settings size={16} />
          <span>Settings</span>
        </div>
      </div>

      {/* Scrollable Area */}
      <div className="flex-1 overflow-y-auto px-2 py-2">
        {teamspaces.map(ts => (
          <TeamspaceItem 
            key={ts.id} 
            teamspace={ts} 
            activePageId={activePageId} 
            onSelectPage={(id) => {
              onSelectPage(id);
              onCloseMobile();
            }}
            onAddPage={onAddPage}
            onOpenSettings={onOpenSettings}
          />
        ))}
      </div>

      {/* Footer */}
      <div className="p-3 border-t border-slate-700/50">
        <div className="flex items-center gap-2 px-2 py-1.5 text-xs text-slate-500 hover:text-slate-300 cursor-pointer transition-colors">
          <Plus size={14} />
          <span>New Page</span>
        </div>
      </div>
    </div>
  );
};
