
import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Editor } from './components/editor/Editor';
import { AIPanel } from './components/ai/AIPanel';
import { MembersModal } from './components/modals/MembersModal';
import { initialTeamspaces } from './data/mockData';
import { Page, Teamspace } from './types';
import { Menu } from 'lucide-react';

// Fake generate ID
const genId = () => Math.random().toString(36).substr(2, 9);

export default function App() {
  const [teamspaces, setTeamspaces] = useState<Teamspace[]>(initialTeamspaces);
  const [activePageId, setActivePageId] = useState<string>(initialTeamspaces[0].pages[0].id);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isAIPanelOpen, setIsAIPanelOpen] = useState(false);
  const [modalState, setModalState] = useState<{ isOpen: boolean; teamspaceId: string | null }>({ isOpen: false, teamspaceId: null });

  // Helper to find page
  const getActivePage = (): Page | undefined => {
    for (const ts of teamspaces) {
      const page = ts.pages.find(p => p.id === activePageId);
      if (page) return page;
    }
    return undefined;
  };

  const getTeamspaceName = (id: string | null) => {
    if(!id) return '';
    const ts = teamspaces.find(t => t.id === id);
    return ts ? ts.name : '';
  };

  const handleUpdatePage = (updatedPage: Page) => {
    const newTeamspaces = teamspaces.map(ts => ({
      ...ts,
      pages: ts.pages.map(p => p.id === updatedPage.id ? updatedPage : p)
    }));
    setTeamspaces(newTeamspaces);
  };

  const handleAddPage = (teamspaceId: string) => {
    const newPage: Page = {
      id: `p-${genId()}`,
      title: '',
      icon: '📄',
      blocks: [],
      updatedAt: new Date(),
      fullWidth: false,
      smallText: false
    };

    const newTeamspaces = teamspaces.map(ts => 
      ts.id === teamspaceId 
        ? { ...ts, pages: [...ts.pages, newPage] }
        : ts
    );
    setTeamspaces(newTeamspaces);
    setActivePageId(newPage.id);
  };

  const handleDeletePage = (pageId: string) => {
    let nextActivePageId = activePageId;
    
    const newTeamspaces = teamspaces.map(ts => {
      const remainingPages = ts.pages.filter(p => p.id !== pageId);
      // If we are deleting the active page, try to switch to another one in the same teamspace
      if (ts.pages.find(p => p.id === pageId) && pageId === activePageId) {
        if (remainingPages.length > 0) {
            nextActivePageId = remainingPages[0].id;
        } else {
            // If no pages left in this ts, we'll try to find any page later
            nextActivePageId = ''; 
        }
      }
      return { ...ts, pages: remainingPages };
    });

    // If we couldn't find a next page in the same teamspace, find ANY page
    if (!nextActivePageId || nextActivePageId === pageId) {
        for(const ts of newTeamspaces) {
            if(ts.pages.length > 0) {
                nextActivePageId = ts.pages[0].id;
                break;
            }
        }
    }

    setTeamspaces(newTeamspaces);
    if(nextActivePageId) setActivePageId(nextActivePageId);
  };

  const activePage = getActivePage();

  return (
    <div className="flex h-screen bg-white overflow-hidden text-slate-900 font-sans selection:bg-blue-100">
      
      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 z-40 bg-black/20 backdrop-blur-sm lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      <Sidebar 
        teamspaces={teamspaces}
        activePageId={activePageId}
        onSelectPage={setActivePageId}
        onAddPage={handleAddPage}
        onOpenSettings={(id) => setModalState({ isOpen: true, teamspaceId: id })}
        isOpen={isSidebarOpen}
        onCloseMobile={() => setIsSidebarOpen(false)}
      />

      <main className="flex-1 flex flex-col min-w-0 relative bg-white">
        {/* Mobile Header */}
        <div className="lg:hidden h-12 flex items-center px-4 border-b border-slate-100">
            <button onClick={() => setIsSidebarOpen(true)} className="p-2 -ml-2 text-slate-500">
                <Menu size={20} />
            </button>
            <span className="font-medium ml-2">{activePage?.title || 'Untitled'}</span>
        </div>

        <div className="flex-1 overflow-y-auto overflow-x-hidden relative scroll-smooth">
            {activePage ? (
                <Editor 
                    page={activePage} 
                    onUpdatePage={handleUpdatePage} 
                    onDeletePage={handleDeletePage}
                    onOpenAI={() => setIsAIPanelOpen(!isAIPanelOpen)}
                />
            ) : (
                <div className="flex items-center justify-center h-full text-slate-400">
                    <div className="text-center">
                        <p className="text-lg font-medium text-slate-600">No page selected</p>
                        <p className="text-sm mt-2">Select a page from the sidebar or create a new one.</p>
                    </div>
                </div>
            )}
        </div>
      </main>

      <AIPanel 
        isOpen={isAIPanelOpen} 
        onClose={() => setIsAIPanelOpen(false)} 
        activePage={activePage || { id: '', title: '', icon: '', blocks: [], updatedAt: new Date() }}
      />
      
      <MembersModal 
        isOpen={modalState.isOpen}
        onClose={() => setModalState({ ...modalState, isOpen: false })}
        teamspaceName={getTeamspaceName(modalState.teamspaceId)}
      />
    </div>
  );
}
