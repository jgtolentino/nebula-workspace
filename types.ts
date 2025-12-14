
export type BlockType = 'text' | 'h1' | 'h2' | 'h3' | 'bullet' | 'number' | 'todo' | 'code' | 'quote' | 'divider';

export type TaskStatus = 'todo' | 'in-progress' | 'done';
export type TaskPriority = 'low' | 'medium' | 'high';

export interface ChecklistItem {
  id: string;
  text: string;
  checked: boolean;
}

export interface RecurrenceConfig {
  frequency: 'monthly' | 'quarterly' | 'annual';
  // Logic: 'ME-2' (Month End minus 2 days), 'WD+3' (Work Day 3 of next month), 'fixed' (e.g. 15th)
  rule: string; 
}

export interface TaskProperties {
  status?: TaskStatus;
  priority?: TaskPriority;
  dueDate?: string; // ISO date string
  assignee?: string; // Owner/Prepare
  reviewer?: string; // Review
  approver?: string; // Approval
  team?: string; // For swimlanes (e.g. 'Design', 'Engineering')
  checklist?: ChecklistItem[]; // Sub-tasks
  recurrence?: RecurrenceConfig; // New field for recurring tasks
}

export interface Block {
  id: string;
  type: BlockType;
  content: string;
  checked?: boolean;
  properties?: TaskProperties & Record<string, any>;
}

export interface Page {
  id: string;
  title: string;
  icon: string; // Emoji or URL
  coverImage?: string;
  viewType?: 'doc' | 'board';
  blocks: Block[];
  updatedAt: Date;
  parentId?: string; // For nesting, though simplistic here
  
  // New Page Settings
  fullWidth?: boolean;
  smallText?: boolean;
  fontStyle?: 'default' | 'serif' | 'mono';
  locked?: boolean;
}

export interface Teamspace {
  id: string;
  name: string;
  type: 'open' | 'closed' | 'private';
  pages: Page[];
}

export interface WorkspaceState {
  teamspaces: Teamspace[];
  activePageId: string | null;
  sidebarOpen: boolean;
  aiPanelOpen: boolean;
}

export interface DocFile {
  path: string;
  folder: string;
  name: string;
  content: string;
}
