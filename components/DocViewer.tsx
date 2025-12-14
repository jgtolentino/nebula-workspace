import React, { useState } from 'react';
import { DocFile } from '../types';
import { SimpleMarkdown } from './SimpleMarkdown';
import { Copy, Check, Download, ExternalLink } from 'lucide-react';

interface DocViewerProps {
  doc: DocFile;
}

export const DocViewer: React.FC<DocViewerProps> = ({ doc }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(doc.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([doc.content], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = doc.name;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex flex-col h-full bg-white shadow-sm rounded-xl overflow-hidden border border-slate-200/60">
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-white">
        <div>
          <h2 className="text-xl font-bold text-slate-900">{doc.name}</h2>
          <p className="text-sm text-slate-500 font-mono mt-1">{doc.path}</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleCopy}
            className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors"
          >
            {copied ? <Check size={16} className="text-green-600" /> : <Copy size={16} />}
            {copied ? 'Copied' : 'Copy'}
          </button>
          <button
            onClick={handleDownload}
            className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-md transition-colors border border-blue-100"
          >
            <Download size={16} />
            Export
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-8 py-8 bg-white">
        <div className="max-w-4xl mx-auto">
            <SimpleMarkdown content={doc.content} />
        </div>
        
        <div className="max-w-4xl mx-auto mt-16 pt-8 border-t border-slate-100 text-center">
            <p className="text-sm text-slate-400">
                Generated via Nebula Spec Kit v1.0 • <a href="#" className="text-blue-500 hover:underline flex inline-flex items-center gap-1">View Source <ExternalLink size={10}/></a>
            </p>
        </div>
      </div>
    </div>
  );
};