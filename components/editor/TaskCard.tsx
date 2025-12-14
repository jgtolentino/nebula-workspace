
import React from 'react';
import { Block, TaskPriority, ChecklistItem } from '../../types';
import { Calendar, User, Eye, ShieldCheck, MoreHorizontal, CheckSquare, Square, ChevronDown, ChevronRight, Repeat } from 'lucide-react';
import clsx from 'clsx';
import { useState } from 'react';

interface TaskCardProps {
  block: Block;
  onUpdate: (id: string, updates: Partial<Block> | any) => void;
}

const PriorityBadge = ({ priority }: { priority?: TaskPriority }) => {
  if (!priority) return null;
  const colors = {
    low: 'bg-slate-100 text-slate-600',
    medium: 'bg-orange-50 text-orange-600',
    high: 'bg-red-50 text-red-600',
  };
  return (
    <span className={clsx("text-[10px] px-1.5 py-0.5 rounded uppercase font-bold tracking-wider", colors[priority])}>
      {priority}
    </span>
  );
};

export const TaskCard: React.FC<TaskCardProps> = ({ block, onUpdate }) => {
  const props = block.properties || {};
  const [showChecklist, setShowChecklist] = useState(true);
  
  const handleChecklistToggle = (itemId: string) => {
    const currentList = props.checklist || [];
    const newList = currentList.map(item => 
      item.id === itemId ? { ...item, checked: !item.checked } : item
    );
    onUpdate(block.id, { properties: { ...props, checklist: newList } });
  };

  const checklistProgress = props.checklist?.length 
    ? Math.round((props.checklist.filter(i => i.checked).length / props.checklist.length) * 100)
    : 0;

  return (
    <div 
      className="bg-white p-3 rounded-lg shadow-sm border border-slate-200 hover:shadow-md transition-all group cursor-grab active:cursor-grabbing relative"
      draggable
      onDragStart={(e) => {
        e.dataTransfer.setData('text/plain', block.id);
        e.dataTransfer.effectAllowed = 'move';
      }}
    >
      {/* Header Tags */}
      <div className="flex items-center justify-between mb-2">
        <div className="flex gap-2">
            <PriorityBadge priority={props.priority} />
            {props.team && (
                <span className="text-[10px] px-1.5 py-0.5 rounded uppercase font-bold tracking-wider bg-blue-50 text-blue-600 opacity-80">
                    {props.team}
                </span>
            )}
            {props.recurrence && (
                 <span className="text-[10px] px-1.5 py-0.5 rounded uppercase font-bold tracking-wider bg-purple-50 text-purple-600 flex items-center gap-1">
                    <Repeat size={10} />
                    {props.recurrence.rule}
                </span>
            )}
        </div>
        <button className="text-slate-400 hover:text-slate-600 opacity-0 group-hover:opacity-100 transition-opacity">
          <MoreHorizontal size={14} />
        </button>
      </div>

      {/* Content */}
      <div className="mb-3">
        <textarea 
            rows={2}
            value={block.content}
            onChange={(e) => onUpdate(block.id, { content: e.target.value })}
            className="w-full text-sm font-medium text-slate-800 bg-transparent outline-none focus:bg-slate-50 rounded px-1 -ml-1 resize-none overflow-hidden"
            spellCheck={false}
        />
      </div>

      {/* Checklist / Sub-tasks */}
      {props.checklist && props.checklist.length > 0 && (
        <div className="mb-3">
          <div 
            className="flex items-center gap-1.5 text-xs text-slate-500 mb-1 cursor-pointer select-none hover:text-slate-700"
            onClick={() => setShowChecklist(!showChecklist)}
          >
            {showChecklist ? <ChevronDown size={12}/> : <ChevronRight size={12}/>}
            <span className="font-medium">Sub-tasks</span>
            <span className="bg-slate-100 px-1.5 rounded-full text-[10px]">{checklistProgress}%</span>
          </div>
          
          {showChecklist && (
            <div className="space-y-1 pl-1">
              {props.checklist.map((item) => (
                <div key={item.id} className="flex items-start gap-2 group/item">
                  <button 
                    onClick={() => handleChecklistToggle(item.id)}
                    className="mt-0.5 text-slate-400 hover:text-blue-500 transition-colors"
                  >
                    {item.checked ? <CheckSquare size={12} className="text-blue-500"/> : <Square size={12}/>}
                  </button>
                  <span className={clsx(
                    "text-xs leading-tight transition-colors",
                    item.checked ? "text-slate-400 line-through" : "text-slate-600"
                  )}>
                    {item.text}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Workflow Chain: Owner -> Reviewer -> Approver */}
      <div className="space-y-1.5 mb-3 border-t border-slate-50 pt-2">
         {/* Owner */}
         <div className="flex items-center justify-between text-xs group/row">
            <span className="text-slate-400 flex items-center gap-1">
                <User size={10} /> Owner
            </span>
            <span className={clsx("font-medium truncate max-w-[100px]", props.assignee ? "text-slate-700" : "text-slate-300 italic")}>
                {props.assignee || 'Unassigned'}
            </span>
         </div>

         {/* Reviewer */}
         {(props.reviewer || props.assignee) && (
             <div className="flex items-center justify-between text-xs group/row">
                <span className="text-slate-400 flex items-center gap-1">
                    <Eye size={10} /> Reviewer
                </span>
                <span className={clsx("font-medium truncate max-w-[100px]", props.reviewer ? "text-purple-700" : "text-slate-300 italic")}>
                    {props.reviewer || 'None'}
                </span>
             </div>
         )}

         {/* Approver */}
         {(props.approver || props.assignee) && (
             <div className="flex items-center justify-between text-xs group/row">
                <span className="text-slate-400 flex items-center gap-1">
                    <ShieldCheck size={10} /> Approver
                </span>
                <span className={clsx("font-medium truncate max-w-[100px]", props.approver ? "text-green-700" : "text-slate-300 italic")}>
                    {props.approver || 'None'}
                </span>
             </div>
         )}
      </div>

      {/* Footer: Due Date */}
      <div className="flex items-center justify-between text-xs pt-2 border-t border-slate-100">
        {props.dueDate ? (
          <div className={clsx("flex items-center gap-1.5 px-2 py-1 rounded", 
            new Date(props.dueDate) < new Date() ? "bg-red-50 text-red-600 font-medium" : "bg-slate-50 text-slate-500"
          )}>
            <Calendar size={12} />
            <span>{new Date(props.dueDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</span>
          </div>
        ) : (
             <div className="flex items-center gap-1.5 text-slate-300 px-2 py-1">
                <Calendar size={12} />
                <span>No Date</span>
             </div>
        )}
      </div>
    </div>
  );
};
