
import React, { useState } from 'react';
import { X, Search, ChevronDown, Shield, User, Settings, Lock } from 'lucide-react';
import clsx from 'clsx';

interface MembersModalProps {
  isOpen: boolean;
  onClose: () => void;
  teamspaceName: string;
}

type Tab = 'General' | 'Members' | 'Security';

interface Member {
  id: string;
  name: string;
  email: string;
  role: 'Workspace owner' | 'Teamspace owner' | 'Teamspace member';
  avatarColor: string;
  initials: string;
  isCurrentUser?: boolean;
}

// SEED DATA: Based on RACI Directory
const MOCK_MEMBERS: Member[] = [
  { id: 'CKVC', name: 'Khalil Veracruz', email: 'khalil.veracruz@omc.com', role: 'Workspace owner', avatarColor: 'bg-purple-600', initials: 'KV', isCurrentUser: true },
  { id: 'RIM', name: 'Rey Meran', email: 'rey.meran@omc.com', role: 'Teamspace owner', avatarColor: 'bg-blue-600', initials: 'RM' },
  { id: 'LAS', name: 'Amor Lasaga', email: 'amor.lasaga@omc.com', role: 'Teamspace member', avatarColor: 'bg-green-600', initials: 'AL' },
  { id: 'BOM', name: 'Beng Manalo', email: 'beng.manalo@omc.com', role: 'Teamspace member', avatarColor: 'bg-orange-500', initials: 'BM' },
  { id: 'JAP', name: 'Jinky Paladin', email: 'jinky.paladin@omc.com', role: 'Teamspace member', avatarColor: 'bg-pink-500', initials: 'JP' },
  { id: 'JPAL', name: 'Jerald Loterte', email: 'jerald.loterte@omc.com', role: 'Teamspace member', avatarColor: 'bg-indigo-500', initials: 'JL' },
  { id: 'JLI', name: 'Jasmin Ignacio', email: 'jasmin.ignacio@omc.com', role: 'Teamspace member', avatarColor: 'bg-teal-500', initials: 'JI' },
  { id: 'JRMO', name: 'Jhoee Oliva', email: 'jhoee.oliva@omc.com', role: 'Teamspace member', avatarColor: 'bg-red-500', initials: 'JO' },
  { id: 'JMSM', name: 'Joana Maravillas', email: 'joana.maravillas@omc.com', role: 'Teamspace member', avatarColor: 'bg-yellow-500', initials: 'JM' },
  { id: 'RMQB', name: 'Sally Brillantes', email: 'sally.brillantes@omc.com', role: 'Teamspace member', avatarColor: 'bg-cyan-600', initials: 'SB' },
  { id: 'CSD', name: 'Cliff Dejecacion', email: 'cliff.dejecacion@omc.com', role: 'Teamspace member', avatarColor: 'bg-slate-600', initials: 'CD' },
  { id: 'JT', name: 'Jake Tolentino', email: 'jgtolentino.rn@gmail.com', role: 'Teamspace member', avatarColor: 'bg-emerald-600', initials: 'JT' },
];

export const MembersModal: React.FC<MembersModalProps> = ({ isOpen, onClose, teamspaceName }) => {
  const [activeTab, setActiveTab] = useState<Tab>('Members');
  const [searchQuery, setSearchQuery] = useState('');

  if (!isOpen) return null;

  const filteredMembers = MOCK_MEMBERS.filter(m => 
    m.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    m.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="w-full max-w-3xl bg-white rounded-xl shadow-2xl flex flex-col max-h-[85vh] overflow-hidden animate-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="px-8 pt-8 pb-4">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-orange-400 rounded-xl flex items-center justify-center shadow-sm">
                 <svg className="w-8 h-8 text-white fill-current" viewBox="0 0 24 24"><path d="M12 3L2 12h3v8h6v-6h2v6h6v-8h3L12 3z"/></svg>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-slate-900">{teamspaceName}</h2>
                <div className="flex items-center gap-2 mt-1 text-slate-500 text-sm">
                  <span>{MOCK_MEMBERS.length} members</span>
                  {activeTab === 'Members' && <span className="px-2 py-0.5 bg-slate-100 rounded text-xs font-medium">Public</span>}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
               <div className="flex items-center gap-1 px-3 py-1.5 bg-slate-100 rounded-md text-slate-600 text-sm font-medium">
                  <span className="text-green-600">✓</span> Joined
               </div>
               <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-md text-slate-400 transition-colors">
                  <X size={20} />
               </button>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex items-center gap-6 mt-8 border-b border-slate-200">
            {['General', 'Members', 'Security'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab as Tab)}
                className={clsx(
                  "pb-3 text-sm font-medium transition-all relative",
                  activeTab === tab ? "text-slate-900" : "text-slate-500 hover:text-slate-700"
                )}
              >
                {tab}
                {activeTab === tab && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-slate-900 rounded-t-full" />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-8 pt-6">
          {activeTab === 'Members' && (
            <div className="space-y-6">
              {/* Controls */}
              <div className="flex gap-4">
                <div className="flex-1 relative">
                  <Search size={16} className="absolute left-3 top-2.5 text-slate-400" />
                  <input 
                    type="text" 
                    placeholder="Search members" 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-shadow"
                  />
                </div>
                <button className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white text-sm font-medium rounded-md shadow-sm transition-colors">
                  Add members
                </button>
              </div>

              {/* List Header */}
              <div className="flex items-center justify-between text-xs font-semibold text-slate-400 uppercase tracking-wider px-2">
                <span>Name</span>
                <span>Role</span>
              </div>

              {/* List */}
              <div className="divide-y divide-slate-100">
                {filteredMembers.map(member => (
                  <div key={member.id} className="flex items-center justify-between py-3 px-2 group hover:bg-slate-50 rounded-lg transition-colors">
                    <div className="flex items-center gap-3">
                      <div className={clsx("w-9 h-9 rounded-full flex items-center justify-center text-white text-xs font-medium shadow-sm", member.avatarColor)}>
                        {member.initials}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium text-slate-900">{member.name}</span>
                          {member.isCurrentUser && (
                            <span className="text-xs text-slate-400 font-normal">(You)</span>
                          )}
                          {member.role === 'Workspace owner' && (
                            <span className="px-1.5 py-0.5 bg-slate-100 text-slate-500 text-[10px] rounded">Workspace owner</span>
                          )}
                        </div>
                        <div className="text-xs text-slate-500">{member.email}</div>
                      </div>
                    </div>
                    
                    <button className="flex items-center gap-2 text-sm text-slate-600 hover:bg-slate-200/50 px-2 py-1 rounded transition-colors">
                      {member.role}
                      <ChevronDown size={14} className="text-slate-400" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'General' && (
             <div className="text-center py-12 text-slate-500">
                <Settings size={48} className="mx-auto mb-4 opacity-20" />
                <p>General settings would appear here.</p>
             </div>
          )}

           {activeTab === 'Security' && (
             <div className="text-center py-12 text-slate-500">
                <Shield size={48} className="mx-auto mb-4 opacity-20" />
                <p>Security audit logs and permissions.</p>
             </div>
          )}
        </div>
      </div>
    </div>
  );
};
