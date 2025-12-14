import React from 'react';

interface SimpleMarkdownProps {
  content: string;
}

export const SimpleMarkdown: React.FC<SimpleMarkdownProps> = ({ content }) => {
  const lines = content.split('\n');
  const renderedLines: React.ReactNode[] = [];
  
  let inCodeBlock = false;
  let codeBlockContent: string[] = [];
  
  let inTable = false;
  let tableRows: string[] = [];

  const flushTable = (keyPrefix: number) => {
    if (tableRows.length === 0) return;
    
    // Check if valid table (basic check for separator)
    // Separator usually is row index 1 (second row) and contains --- or :---
    const hasSeparator = tableRows.length >= 2 && /[|]\s*:?-+:?\s*[|]/.test(tableRows[1]);
    
    if (hasSeparator) {
        const parseRow = (row: string) => row.trim().split('|').filter((_, i, arr) => {
             // Basic filtering of empty start/end splits if pipe exists there
             if (i === 0 && row.trim().startsWith('|')) return false;
             if (i === arr.length - 1 && row.trim().endsWith('|')) return false;
             return true;
        });

        const header = parseRow(tableRows[0]);
        // Row 1 is separator, skip
        const body = tableRows.slice(2).map(parseRow);

        renderedLines.push(
            <div key={`table-${keyPrefix}`} className="my-4 overflow-x-auto rounded-lg border border-slate-200 shadow-sm bg-white">
                <table className="min-w-full divide-y divide-slate-200 text-sm">
                    <thead className="bg-slate-50 text-slate-700 font-semibold">
                        <tr>
                            {header.map((h, i) => (
                                <th key={i} className="px-4 py-3 text-left whitespace-nowrap bg-slate-100/50 border-r border-slate-200 last:border-r-0">
                                    {/* Render bold in headers */}
                                    {h.includes('**') ? 
                                        h.split(/(\*\*.*?\*\*)/).map((part, pIdx) => 
                                            part.startsWith('**') && part.endsWith('**') 
                                                ? <span key={pIdx}>{part.slice(2, -2)}</span> 
                                                : part
                                        ) : h.trim()
                                    }
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-slate-100">
                        {body.map((row, i) => (
                            <tr key={i} className="hover:bg-slate-50/50 transition-colors">
                                {row.map((cell, j) => (
                                    <td key={j} className="px-4 py-2 text-slate-600 border-r border-slate-100 last:border-r-0 align-top">
                                        {cell.includes('**') ? 
                                            cell.split(/(\*\*.*?\*\*)/).map((part, pIdx) => 
                                                part.startsWith('**') && part.endsWith('**') 
                                                    ? <strong key={pIdx} className="text-slate-900 font-semibold">{part.slice(2, -2)}</strong> 
                                                    : part
                                            ) 
                                            : cell.includes('<br>') ?
                                                cell.split('<br>').map((line, lIdx) => <div key={lIdx}>{line}</div>)
                                            : cell.trim()
                                        }
                                    </td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        );
    } else {
        // Render as text if not table
        renderedLines.push(
            <div key={`text-table-fail-${keyPrefix}`} className="whitespace-pre-wrap mb-2 text-slate-700">
                {tableRows.map((r, i) => <div key={i}>{r}</div>)}
            </div>
        );
    }
    tableRows = [];
    inTable = false;
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const trimmed = line.trim();

    // Code Blocks
    if (trimmed.startsWith('```')) {
      if (inTable) flushTable(i);
      
      if (inCodeBlock) {
        renderedLines.push(
          <div key={`code-${i}`} className="my-4 rounded-lg bg-slate-900 p-4 text-sm text-slate-50 overflow-x-auto font-mono">
            <pre>{codeBlockContent.join('\n')}</pre>
          </div>
        );
        codeBlockContent = [];
        inCodeBlock = false;
      } else {
        inCodeBlock = true;
      }
      continue;
    }

    if (inCodeBlock) {
      codeBlockContent.push(line);
      continue;
    }

    // Table Detection
    if (trimmed.startsWith('|')) {
        if (!inTable) inTable = true;
        tableRows.push(line);
        if (i === lines.length - 1) flushTable(i);
        continue;
    } else {
        if (inTable) flushTable(i);
    }

    // Headers
    if (line.startsWith('# ')) {
      renderedLines.push(<h1 key={i} className="text-3xl font-bold text-slate-900 mt-8 mb-4 pb-2 border-b border-slate-200">{line.substring(2)}</h1>);
      continue;
    }
    if (line.startsWith('## ')) {
      renderedLines.push(<h2 key={i} className="text-2xl font-bold text-slate-800 mt-6 mb-3">{line.substring(3)}</h2>);
      continue;
    }
    if (line.startsWith('### ')) {
      renderedLines.push(<h3 key={i} className="text-xl font-semibold text-slate-800 mt-5 mb-2">{line.substring(4)}</h3>);
      continue;
    }
    if (line.startsWith('#### ')) {
        renderedLines.push(<h4 key={i} className="text-lg font-semibold text-slate-800 mt-4 mb-2">{line.substring(5)}</h4>);
        continue;
      }

    // Horizontal Rule
    if (trimmed === '---') {
        renderedLines.push(<hr key={i} className="my-8 border-t border-slate-300" />);
        continue;
    }

    // Checkboxes
    if (trimmed.startsWith('- [ ]') || trimmed.startsWith('- [x]')) {
        const checked = trimmed.startsWith('- [x]');
        const text = line.replace(/^- \[[ x]\] /, '');
        renderedLines.push(
             <div key={i} className="ml-4 flex items-center mt-2">
                <input type="checkbox" checked={checked} disabled className="mr-3 h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"/>
                <span className={checked ? "text-slate-500 line-through" : "text-slate-700"}>{text}</span>
             </div>
        );
        continue;
    }

    // Lists
    const isUl = trimmed.startsWith('- ');
    const isOl = /^\d+\.\s/.test(trimmed);

    if (isUl) {
        const text = line.replace(/^- /, '');
        renderedLines.push(
            <div key={i} className="ml-6 flex items-start mt-1">
                <span className="mr-2 text-slate-400 select-none">•</span>
                <span className="text-slate-700 leading-relaxed">{text}</span>
            </div>
        );
        continue;
    }
    
    if (isOl) {
        const text = line.replace(/^\d+\.\s/, '');
        const number = line.match(/^\d+\./)?.[0];
        renderedLines.push(
            <div key={i} className="ml-6 flex items-start mt-1">
                <span className="mr-2 text-slate-400 select-none font-mono text-xs mt-1">{number}</span>
                <span className="text-slate-700 leading-relaxed">{text}</span>
            </div>
        );
        continue;
    }

    // Empty lines
    if (trimmed === '') {
      renderedLines.push(<div key={i} className="h-4"></div>);
      continue;
    }

    // Regular Paragraphs
    renderedLines.push(<p key={i} className="mb-2 text-slate-700 leading-relaxed">{line}</p>);
  }

  return <div className="markdown-body font-sans">{renderedLines}</div>;
};