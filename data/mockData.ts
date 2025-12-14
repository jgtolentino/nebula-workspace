
import { Teamspace, Page } from '../types';

export const initialTeamspaces: Teamspace[] = [
  {
    id: 'ts-finance',
    name: 'TBWA-Finance',
    type: 'open',
    pages: [
      {
        id: 'p-finance',
        title: 'Finance Workspace',
        icon: '💰',
        viewType: 'doc',
        updatedAt: new Date(),
        blocks: [
          { id: 'b-fw-1', type: 'text', content: "This workspace helps keep our month-end and daily finance operations structured, transparent, and productive. It's a central hub for all tasks, reports, and updates—making collaboration smoother whether you're in the office or on the go." },
          { id: 'b-fw-2', type: 'h3', content: 'Getting Started' },
          { id: 'b-fw-3', type: 'bullet', content: 'Each card on this board represents a task or deliverable. Click to open, add details, upload files, or leave comments.' },
          { id: 'b-fw-4', type: 'bullet', content: 'Move cards through stages (**Not Started** → **In Progress** → **Completed**) to reflect progress.' },
          { id: 'b-fw-5', type: 'bullet', content: 'Every task must have a clear **Assignee** and **Deadline**. Some tasks may also include a designated **Reviewer** for accuracy.' },
          { id: 'b-fw-6', type: 'bullet', content: 'Only the task owner updates their items.' },
        ]
      },
      {
        id: 'p-active-board',
        title: 'Active Finance Board',
        icon: '⚡',
        viewType: 'board',
        updatedAt: new Date(),
        blocks: [
          // --- PAYROLL & PERSONNEL ---
          { 
            id: 't-pay-1', 
            type: 'todo', 
            content: 'Process Month-End Payroll & Final Pay', 
            checked: false, 
            properties: { 
              status: 'done', 
              priority: 'high', 
              assignee: 'RIM', 
              reviewer: 'CKVC', 
              approver: 'CKVC', 
              dueDate: '2025-10-24',
              recurrence: { frequency: 'monthly', rule: 'ME-7' },
              team: 'Finance',
              checklist: [
                  { id: 'p1', text: 'Compute Gross Pay & Deductions', checked: true },
                  { id: 'p2', text: 'Review SL Conversions', checked: true },
                  { id: 'p3', text: 'Calculate Early Retirement Accrual', checked: true },
                  { id: 'p4', text: 'Finalize Payroll Sheet', checked: true }
              ]
            } 
          },

          // --- REVENUE & BILLING ---
          { 
            id: 't-bill-1', 
            type: 'todo', 
            content: 'Client Billings (Production/Retainer/Media)', 
            checked: false, 
            properties: { 
              status: 'in-progress', 
              priority: 'medium', 
              assignee: 'JPAL', 
              reviewer: 'BOM', 
              approver: 'CKVC', 
              dueDate: '2025-10-27',
              recurrence: { frequency: 'monthly', rule: 'ME-4' },
              team: 'Finance',
              checklist: [
                { id: 'b1', text: 'Identify billable costs vs contracts', checked: true },
                { id: 'b2', text: 'Accrue estimated Production Fees', checked: false },
                { id: 'b3', text: 'Compute Media Commission', checked: false },
                { id: 'b4', text: 'Draft Invoices', checked: false }
              ]
            } 
          },
          { 
            id: 't-wip-1', 
            type: 'todo', 
            content: 'WIP/OOP Reconciliation & Reclass (III. WIP)', 
            checked: false, 
            properties: { 
              status: 'in-progress', 
              priority: 'high', 
              assignee: 'JPAL', 
              reviewer: 'RIM', 
              approver: 'CKVC (FD)', 
              dueDate: '2025-10-29', 
              recurrence: { frequency: 'monthly', rule: 'ME-2' }, 
              team: 'Finance',
              checklist: [
                { id: 'c1', text: 'Reconcile billable WIP vs Internal OOP', checked: true },
                { id: 'c2', text: 'Perform Reclass WIP to OOP', checked: false },
                { id: 'c3', text: 'Move costs back if non-billable', checked: false }
              ]
            } 
          },
          { 
            id: 't-wip-2', 
            type: 'todo', 
            content: 'Prepare WIP schedule summary per Job#', 
            checked: false, 
            properties: { 
              status: 'todo', 
              priority: 'medium', 
              assignee: 'JRMO', 
              reviewer: 'JPAL', 
              approver: 'BOM', 
              dueDate: '2025-10-28',
              recurrence: { frequency: 'monthly', rule: 'ME-3' },
              team: 'Finance'
            } 
          },

          // --- TAX & COMPLIANCE (BIR) ---
          { 
            id: 't-tax-1', 
            type: 'todo', 
            content: 'Calculate Monthly Tax Provision & PPB', 
            checked: false, 
            properties: { 
              status: 'todo', 
              priority: 'high', 
              assignee: 'RIM', 
              reviewer: 'RIM (SFM)', 
              approver: 'CKVC', 
              dueDate: '2025-10-27',
              recurrence: { frequency: 'monthly', rule: 'ME-4' },
              team: 'Finance'
            } 
          },
          { 
            id: 't-vat-1', 
            type: 'todo', 
            content: 'Compile & Record Input VAT Entries', 
            checked: false, 
            properties: { 
              status: 'todo', 
              priority: 'medium', 
              assignee: 'JLI', 
              reviewer: 'JPAL', 
              approver: 'RIM', 
              dueDate: '2025-10-27',
              recurrence: { frequency: 'monthly', rule: 'ME-4' },
              team: 'Finance'
            } 
          },
          { 
            id: 't-bir-1601c', 
            type: 'todo', 
            content: 'File BIR Form 1601-C (Compensation)', 
            checked: false, 
            properties: { 
              status: 'todo', 
              priority: 'high', 
              assignee: 'BOM', 
              reviewer: 'RIM', 
              approver: 'CKVC', 
              dueDate: '2025-11-15', // Actually next month, but tracked here
              recurrence: { frequency: 'monthly', rule: 'fixed:15' }, 
              team: 'Finance',
              checklist: [
                  { id: 'f1', text: 'Prep & File Request (WD-4)', checked: false },
                  { id: 'f2', text: 'Report Approval (WD-2)', checked: false },
                  { id: 'f3', text: 'Payment Approval (WD-1)', checked: false },
                  { id: 'f4', text: 'Remittance', checked: false }
              ]
            } 
          },

          // --- ACCRUALS & EXPENSES ---
          { 
            id: 't-acc-1', 
            type: 'todo', 
            content: 'Record Consultancy & General Expense Accruals', 
            checked: false, 
            properties: { 
              status: 'todo', 
              priority: 'medium', 
              assignee: 'RIM', 
              reviewer: 'CKVC', 
              approver: 'CKVC', 
              dueDate: '2025-10-28',
              recurrence: { frequency: 'monthly', rule: 'ME-3' },
              team: 'Finance'
            } 
          },
          { 
            id: 't-acc-2', 
            type: 'todo', 
            content: 'Corporate Accruals (Mgmt Fees, Royalty, Innovations)', 
            checked: false, 
            properties: { 
              status: 'todo', 
              priority: 'medium', 
              assignee: 'BOM', 
              reviewer: 'RIM', 
              approver: 'CKVC', 
              dueDate: '2025-10-27',
              recurrence: { frequency: 'monthly', rule: 'ME-4' },
              team: 'Finance'
            } 
          },

          // --- ASSETS & TREASURY ---
          { 
            id: 't-asset-1', 
            type: 'todo', 
            content: 'Monthly Depreciation & Amortization', 
            checked: false, 
            properties: { 
              status: 'todo', 
              priority: 'low', 
              assignee: 'BOM', 
              reviewer: 'RIM', 
              approver: 'CKVC', 
              dueDate: '2025-10-28',
              recurrence: { frequency: 'monthly', rule: 'ME-3' },
              team: 'Finance'
            } 
          },
          { 
            id: 't-treasury-1', 
            type: 'todo', 
            content: 'Bank Charges, Forex Reval, Stock Options', 
            checked: false, 
            properties: { 
              status: 'todo', 
              priority: 'medium', 
              assignee: 'BOM', 
              reviewer: 'RIM', 
              approver: 'CKVC', 
              dueDate: '2025-10-28',
              recurrence: { frequency: 'monthly', rule: 'ME-3' },
              team: 'Finance'
            } 
          },

          // --- REPORTING & CLOSE ---
          { 
            id: 't-final-tb', 
            type: 'todo', 
            content: 'Final TB Review & Sign-off', 
            checked: false, 
            properties: { 
              status: 'todo', 
              priority: 'high', 
              assignee: 'RIM (SFM)', 
              reviewer: 'CKVC (FD)', 
              approver: 'CKVC (FD)', 
              dueDate: '2025-10-30',
              recurrence: { frequency: 'monthly', rule: 'ME-1' },
              team: 'Finance'
            } 
          },
          { 
            id: 't-rep-1', 
            type: 'todo', 
            content: 'Regional Reporting - Flash/Revenue', 
            checked: false, 
            properties: { 
              status: 'todo', 
              priority: 'high', 
              assignee: 'BOM', 
              reviewer: 'RIM', 
              approver: 'CKVC', 
              dueDate: '2025-11-03',
              recurrence: { frequency: 'monthly', rule: 'WD+3' }, 
              team: 'Finance'
            } 
          },
        ]
      },
      {
        id: 'p-wbs',
        title: 'WBS: Month-End Close',
        icon: '🏗️',
        viewType: 'doc',
        updatedAt: new Date(),
        fullWidth: true,
        blocks: [
          { id: 'wbs-head', type: 'text', content: 'Work Breakdown Structure (WBS) for Monthly Finance Closing Cycle. Tasks are organized by process category.' },
          
          { id: 'wbs-1', type: 'h3', content: '1.0 Payroll & Compensation' },
          { id: 'wbs-1-1', type: 'todo', content: '1.1 Process and record Payroll, Final Pay, SL Conversions (RIM | 2 Days)', checked: false },
          { id: 'wbs-1-2', type: 'todo', content: '1.2 Accrue monthly expense for Employee Cellphone Allowance (RMQB | 1.5 Days)', checked: false },
          
          { id: 'wbs-2', type: 'h3', content: '2.0 Tax & Compliance' },
          { id: 'wbs-2-1', type: 'todo', content: '2.1 Calculate and record monthly Tax Provision & PPB (RIM | 2 Days)', checked: false },
          { id: 'wbs-2-2', type: 'todo', content: '2.2 Compile and record monthly Input VAT entries & VAT Report (JLI | 2 Days)', checked: false },
          { id: 'wbs-2-3', type: 'todo', content: '2.3 Compile, review, and record monthly VAT Report - Initial & Additional (JAP | 2 Days)', checked: false },
          
          { id: 'wbs-3', type: 'h3', content: '3.0 Revenue & Billings' },
          { id: 'wbs-3-1', type: 'todo', content: '3.1 Recognize revenue and billable costs (Production, Retainer, Media) (JPAL | 2 Days)', checked: false },
          { id: 'wbs-3-2', type: 'todo', content: '3.2 Client Billings: Accrue estimated Out-of-Pocket Costs (JPAL | 2 Days)', checked: false },
          
          { id: 'wbs-4', type: 'h3', content: '4.0 WIP & OOP Management' },
          { id: 'wbs-4-1', type: 'todo', content: '4.1 Reconcile and reclassify costs (Billable WIP vs Internal OOP) (JPAL | 2 Days)', checked: false },
          { id: 'wbs-4-2', type: 'todo', content: '4.2 Prepare WIP schedule summary per Job# (JRMO | 2 Days)', checked: false },
          
          { id: 'wbs-5', type: 'h3', content: '5.0 Expense Accruals' },
          { id: 'wbs-5-1', type: 'todo', content: '5.1 Record accruals for Consultancy Fees & General Expenses (RIM | 2 Days)', checked: false },
          { id: 'wbs-5-2', type: 'todo', content: '5.2 Corporate Accruals: Management fees, Royalty fees, Innovations (BOM | 2 Days)', checked: false },
          
          { id: 'wbs-6', type: 'h3', content: '6.0 Assets & Treasury' },
          { id: 'wbs-6-1', type: 'todo', content: '6.1 Record monthly Depreciation/Amortization (BOM | 2 Days)', checked: false },
          { id: 'wbs-6-2', type: 'todo', content: '6.2 Record bank charges, forex revaluation (BOM | 2 Days)', checked: false },
        ]
      },
      {
        id: 'p-monthly-tasks',
        title: 'Detailed Monthly Tasks',
        icon: '📊',
        viewType: 'doc',
        updatedAt: new Date(),
        fullWidth: true,
        blocks: [
          { id: 'b-mt-1', type: 'h2', content: 'Task Allocation Matrix' },
          { id: 'b-mt-2', type: 'text', content: 'Overview of recurring monthly tasks, assigned responsibilities, and standard turnaround times.' },
          { id: 'b-mt-3', type: 'code', content: `| Employee Code | Task Category | Detailed Monthly Tasks | Reviewed by | Approved by | Preparation | Review | Approval |
|---|---|---|---|---|---|---|---|
| RIM | Payroll & Personnel | Process and record Payroll, Final Pay, SL Conversions, and early retirement accrual. | CKVC | CKVC | 1 Day | 0.5 Day | 0.5 Day |
| RIM | Tax & Provisions | Calculate and record the monthly Tax Provision and PPB Provision (performance bonuses). | CKVC | CKVC | 1 Day | 0.5 Day | 0.5 Day |
| RIM | Rent & Leases | Record recurring monthly Rental Income/Expense and monthly amortization expense for employee hospitalization plans. | CKVC | CKVC | 1 Day | 0.5 Day | 0.5 Day |
| RIM | Accruals & Expenses | Record accruals for Consultancy Fees and various routine General Expense Accruals. | CKVC | CKVC | 1 Day | 0.5 Day | 0.5 Day |
| BOM | Amortization | Allocating prepaid expenses and capital costs over time. Record monthly Depreciation/Amortization. | RIM | CKVC | 1 Day | 0.5 Day | 0.5 Day |
| BOM | Corporate Accruals | Accrue monthly expenses for Management and Royalty fees, consulting fees. | RIM | CKVC | 1 Day | 0.5 Day | 0.5 Day |
| BOM | Treasury | Record monthly bank charges, forex revaluation, and stock option grants. | RIM | CKVC | 1 Day | 0.5 Day | 0.5 Day |
| JPAL | Client Billings | Recognizing revenue and billable costs. Accrue estimated Production, Retainer Fees. | BOM | CKVC | 1 Day | 0.5 Day | 0.5 Day |
| JPAL | WIP/OOP | Reconciling and reclassifying costs. Perform month-end Reclassifications. | BOM | CKVC | 1 Day | 0.5 Day | 0.5 Day |
| JLI | VAT | Compile and record monthly Input VAT entries and the monthly VAT Report. | JPAL | CKVC | 1 Day | 0.5 Day | 0.5 Day |` },
        ]
      }
    ]
  },
  {
    id: 'ts-engineering',
    name: 'Engineering',
    type: 'closed',
    pages: [
      {
        id: 'p-backend',
        title: 'Backend Architecture',
        icon: '🏗️',
        updatedAt: new Date(),
        viewType: 'doc',
        blocks: [
          { id: 'b-e1', type: 'h1', content: 'Supabase & RLS' },
          { id: 'b-e2', type: 'text', content: 'All security is enforced at the database level.' },
        ]
      }
    ]
  }
];
