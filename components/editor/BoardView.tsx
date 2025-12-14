
import React, { useState } from 'react';
import { Block, TaskStatus } from '../../types';
import { TaskCard } from './TaskCard';
import { 
  Plus, 
  CircleDashed, 
  Circle, 
  CheckCircle2, 
  Search, 
  ArrowUpDown, 
  Zap, 
  ChevronDown, 
  ChevronRight,
  Layout,
  Table,
  BarChart2,
  List,
  MoreHorizontal,
  CalendarDays
} from 'lucide-react';
import clsx from 'clsx';

interface BoardViewProps {
  blocks: Block[];
  onUpdateBlock: (id: string, content: string) => void;
  onUpdateProperties: (id: string, properties: any) => void;
  onAddBlock: (type: 'todo', properties?: any) => void;
}

const COLUMNS: { id: TaskStatus; label: string; icon: React.ReactNode; color: string; bg: string }[] = [
  { id: 'todo', label: 'To-do', icon: <CircleDashed size={14}/>, color: 'text-slate-500', bg: 'bg-slate-100 text-slate-700' },
  { id: 'in-progress', label: 'In progress', icon: <Circle size={14} className="text-blue-500"/>, color: 'text-blue-500', bg: 'bg-blue-50 text-blue-700' },
  { id: 'done', label: 'Complete', icon: <CheckCircle2 size={14} className="text-green-600"/>, color: 'text-green-600', bg: 'bg-green-50 text-green-700' },
];

const SWIMLANES = ['Design', 'Engineering', 'Finance', 'No Team'];

const FISCAL_PERIODS = [
    { label: 'Oct 2025 Close', date: '2025-10-31' },
    { label: 'Nov 2025 Close', date: '2025-11-30' },
    { label: 'Dec 2025 Close', date: '2025-12-31' }, // Year End
];

export const BoardView: React.FC<BoardViewProps> = ({ 
  blocks, 
  onUpdateBlock, 
  onUpdateProperties,
  onAddBlock
}) => {
  const [dragOverColumn, setDragOverColumn] = useState<string | null>(null);
  const [collapsedSwimlanes, setCollapsedSwimlanes] = useState<Record<string, boolean>>({});
  const [selectedPeriod, setSelectedPeriod] = useState(FISCAL_PERIODS[0]);

  // Filter only todo items for the board
  const tasks = blocks.filter(b => b.type === 'todo');

  const handleDrop = (e: React.DragEvent, status: TaskStatus, team: string) => {
    e.preventDefault();
    setDragOverColumn(null);
    const blockId = e.dataTransfer.getData('text/plain');
    if (blockId) {
      const block = tasks.find(b => b.id === blockId);
      if (block) {
        onUpdateProperties(blockId, { ...block.properties, status, team });
      }
    }
  };

  const handleDragOver = (e: React.DragEvent, status: TaskStatus, team: string) => {
    e.preventDefault();
    setDragOverColumn(`${team}-${status}`);
  };

  const toggleSwimlane = (team: string) => {
    setCollapsedSwimlanes(prev => ({ ...prev, [team]: !prev[team] }));
  };

  // --- Dynamic Date Calculation Logic ---
  const calculateDynamicDate = (task: Block, periodEnd: string) => {
     if (!task.properties?.recurrence) {
         // Return existing due date if not recurring
         return task.properties?.dueDate;
     }

     const rule = task.properties.recurrence.rule; // e.g., 'ME-2', 'ME+3'
     const endDate = new Date(periodEnd);

     if (rule.startsWith('ME')) {
         // Month End Logic
         const offset = parseInt(rule.replace('ME', ''));
         const targetDate = new Date(endDate);
         targetDate.setDate(endDate.getDate() + offset);
         return targetDate.toISOString();
     }
     
     if (rule.startsWith('WD')) {
         // Work Day Logic (Simplified: just adds days, real world would skip weekends)
         const offset = parseInt(rule.replace('WD', ''));
         const targetDate = new Date(endDate);
         targetDate.setDate(endDate.getDate() + offset);
         // Move to next Monday if weekend (Simple heuristic)
         if (targetDate.getDay() === 0) targetDate.setDate(targetDate.getDate() + 1);
         if (targetDate.getDay() === 6) targetDate.setDate(targetDate.getDate() + 2);
         return targetDate.toISOString();
     }

     return task.properties?.dueDate;
  };

  return (
    <div className="h-full flex flex-col bg-white">
      {/* View Header & Toolbar */}
      <div className="px-8 pt-6 pb-2">
        <div className="flex items-center justify-between mb-4">
             <div className="flex items-center gap-2">
                <div className="p-1 bg-orange-100 rounded text-orange-600">
                    <Layout size={18} />
                </div>
                <h1 className="text-3xl font-bold text-slate-900">Kanban board</h1>
            </div>
            
            {/* Fiscal Period Selector */}
            <div className="flex items-center gap-3 bg-slate-50 border border-slate-200 p-1.5 rounded-lg">
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wide ml-2">Fiscal Period:</span>
                <select 
                    className="bg-white border border-slate-200 text-slate-700 text-sm rounded px-2 py-1 outline-none focus:border-blue-500"
                    onChange={(e) => setSelectedPeriod(FISCAL_PERIODS.find(p => p.date === e.target.value) || FISCAL_PERIODS[0])}
                    value={selectedPeriod.date}
                >
                    {FISCAL_PERIODS.map(p => (
                        <option key={p.date} value={p.date}>{p.label}</option>
                    ))}
                </select>
                <div className="h-4 w-px bg-slate-300 mx-1"></div>
                <button className="text-slate-500 hover:text-blue-600 transition-colors">
                    <CalendarDays size={18} />
                </button>
            </div>
        </div>

        {/* View Tabs */}
        <div className="flex items-center justify-between border-b border-slate-200 pb-2">
            <div className="flex items-center gap-1">
                <ViewTab icon={Layout} label="Kanban board" active />
                <ViewTab icon={List} label="Detailed board" />
                <ViewTab icon={Table} label="Table view" />
            </div>
            <div className="flex items-center gap-2">
                <button className="bg-blue-500 hover:bg-blue-600 text-white text-sm font-medium px-3 py-1 rounded flex items-center gap-1 transition-colors">
                    New Task <ChevronDown size={14} />
                </button>
            </div>
        </div>
      </div>

      {/* Board Content */}
      <div className="flex-1 overflow-x-auto overflow-y-auto px-8 pb-12">
        <div className="min-w-[900px]">
            {/* Sticky Header Row */}
            <div className="grid grid-cols-3 gap-4 mb-2 sticky top-0 bg-white z-10 py-2 border-b border-transparent">
                {COLUMNS.map(col => {
                    const count = tasks.filter(t => (t.properties?.status || 'todo') === col.id).length;
                    return (
                        <div key={col.id} className="flex items-center gap-2">
                            <div className={clsx("flex items-center gap-1.5 px-2 py-0.5 rounded-full text-sm font-medium", col.bg)}>
                                {col.icon}
                                <span>{col.label}</span>
                                <span className="text-xs opacity-60 ml-1">{count}</span>
                            </div>
                            <div className="flex-1" />
                            <button className="text-slate-400 hover:text-slate-600 p-1 opacity-0 hover:opacity-100">
                                <Plus size={14} />
                            </button>
                            <button className="text-slate-400 hover:text-slate-600 p-1 opacity-0 hover:opacity-100">
                                <MoreHorizontal size={14} />
                            </button>
                        </div>
                    );
                })}
            </div>

            {/* Swimlanes */}
            {SWIMLANES.map(team => {
                const isCollapsed = collapsedSwimlanes[team];
                const teamTasks = tasks.filter(t => {
                    const taskTeam = t.properties?.team || 'No Team';
                    return taskTeam === team;
                });
                
                if (teamTasks.length === 0 && team !== 'Finance') return null; // Hide empty non-finance lanes for cleanliness

                return (
                    <div key={team} className="mb-6">
                        {/* Swimlane Header */}
                        <div className="flex items-center gap-1 mb-2 group cursor-pointer" onClick={() => toggleSwimlane(team)}>
                            <button className="p-0.5 hover:bg-slate-100 rounded text-slate-500">
                                {isCollapsed ? <ChevronRight size={14}/> : <ChevronDown size={14}/>}
                            </button>
                            <div className="px-1.5 py-0.5 rounded hover:bg-slate-100 text-sm font-medium text-slate-800">
                                {team}
                            </div>
                            <span className="text-xs text-slate-400">{teamTasks.length}</span>
                            <div className="flex-1 h-px bg-slate-100 ml-2 group-hover:bg-slate-200 transition-colors" />
                        </div>

                        {/* Swimlane Grid */}
                        {!isCollapsed && (
                            <div className="grid grid-cols-3 gap-4">
                                {COLUMNS.map(col => {
                                    const colTasks = teamTasks.filter(t => (t.properties?.status || 'todo') === col.id);
                                    const dropKey = `${team}-${col.id}`;
                                    
                                    return (
                                        <div 
                                            key={dropKey}
                                            className={clsx(
                                                "min-h-[60px] rounded-lg transition-colors p-1",
                                                dragOverColumn === dropKey ? "bg-blue-50 ring-1 ring-blue-200" : "hover:bg-slate-50/50"
                                            )}
                                            onDragOver={(e) => handleDragOver(e, col.id, team)}
                                            onDragLeave={() => setDragOverColumn(null)}
                                            onDrop={(e) => handleDrop(e, col.id, team)}
                                        >
                                            <div className="space-y-2">
                                                {colTasks.map(task => {
                                                    // DYNAMIC DATE OVERRIDE
                                                    // We clone the block just for rendering to show the calculated date
                                                    const calculatedDate = calculateDynamicDate(task, selectedPeriod.date);
                                                    const renderedBlock = {
                                                        ...task,
                                                        properties: {
                                                            ...task.properties,
                                                            dueDate: calculatedDate
                                                        }
                                                    };

                                                    return (
                                                        <TaskCard 
                                                            key={task.id} 
                                                            block={renderedBlock} 
                                                            onUpdate={(id, updates) => {
                                                                if (updates.content !== undefined) onUpdateBlock(id, updates.content);
                                                                else onUpdateProperties(id, { ...task.properties, ...updates });
                                                            }}
                                                        />
                                                    );
                                                })}
                                                
                                                <button 
                                                    onClick={() => onAddBlock('todo', { status: col.id, team })}
                                                    className="flex items-center gap-2 text-sm text-slate-400 hover:text-slate-600 px-2 py-1.5 rounded hover:bg-slate-100 w-full text-left transition-colors group/btn"
                                                >
                                                    <Plus size={14} />
                                                    <span>New page</span>
                                                </button>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        )}
                    </div>
                );
            })}
        </div>
      </div>
    </div>
  );
};

const ViewTab = ({ icon: Icon, label, active }: any) => (
    <button className={clsx(
        "flex items-center gap-1.5 px-3 py-1.5 rounded text-sm font-medium transition-colors",
        active ? "bg-slate-100 text-slate-900" : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
    )}>
        <Icon size={14} className={active ? "text-slate-900" : "text-slate-500"}/>
        {label}
    </button>
);
