import React from 'react';
import { 
  Network, 
  Cpu, 
  ShieldCheck, 
  Brain, 
  Settings, 
  Terminal, 
  RefreshCw 
} from 'lucide-react';

interface SidebarProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  onResync: () => void;
  isResyncing: boolean;
}

export default function Sidebar({ currentTab, setCurrentTab, onResync, isResyncing }: SidebarProps) {
  const navItems = [
    { id: 'alignment', label: 'Semantic Alignment', icon: Network },
    { id: 'orchestration', label: 'Edge Orchestration', icon: Cpu },
    { id: 'verification', label: 'Physical Verification', icon: ShieldCheck },
    { id: 'grounding', label: 'XAI Grounding', icon: Brain },
  ];

  return (
    <aside className="fixed h-full w-64 left-0 top-0 border-r border-[#1F2937] bg-[#0B0F19] flex flex-col py-6 z-50">
      {/* Brand Group */}
      <div className="px-5 mb-8 flex items-center gap-2.5">
        <div className="w-8 h-8 bg-[#10B981] flex items-center justify-center rounded-sm font-mono font-bold text-black shrink-0">SGN</div>
        <div>
          <h1 className="text-xs font-bold uppercase tracking-widest text-[#E5E7EB]">SYNCHRO-NET</h1>
          <p className="text-[9px] text-[#6B7280] font-mono tracking-tighter">v4.0.2 // SAGIN-CPN</p>
        </div>
      </div>

      {/* Navigation list */}
      <nav className="flex-1 space-y-1 px-3">
        {navItems.map((item) => {
          const IconComponent = item.icon;
          const isActive = currentTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setCurrentTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded text-left transition-all duration-200 ${
                isActive
                  ? 'text-[#10B981] bg-[#10b981]/10 border-r-2 border-[#10B981]'
                  : 'text-[#9CA3AF] hover:text-[#E5E7EB] hover:bg-[#1F2937]/50'
              }`}
            >
              <IconComponent size={18} className={isActive ? 'text-[#10B981]' : 'text-[#9CA3AF] opacity-85'} />
              <span className="text-sm font-sans font-medium">{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Footer System Panel */}
      <div className="mt-auto px-4 space-y-4">
        {/* Initiate Resync Action */}
        <button
          onClick={onResync}
          disabled={isResyncing}
          className={`w-full py-2.5 rounded font-mono text-xs tracking-widest font-bold flex items-center justify-center gap-2 active:scale-95 transition-all outline-none ${
            isResyncing 
              ? 'bg-[#1F2937] text-[#6B7280] cursor-wait animate-pulse' 
              : 'bg-[#10b981]/10 hover:bg-[#10b981]/20 text-[#10B981] border border-[#10b981]/30 hover:border-[#10b981]/50'
          }`}
        >
          <RefreshCw size={14} className={isResyncing ? 'animate-spin text-[#10B981]' : ''} />
          {isResyncing ? 'RESYNCING SYSTEM...' : 'INITIATE RESYNC'}
        </button>

        {/* User Identity Info */}
        <div className="border-t border-[#1F2937] pt-4">
          <div className="flex items-center gap-3 px-2 py-3 bg-[#161B26] border border-[#1F2937] rounded mb-2">
            <div className="w-8 h-8 rounded-sm bg-[#0B0F19] border border-[#10B981]/30 flex items-center justify-center font-mono text-xs text-[#10B981] font-bold">
              OP
            </div>
            <div>
              <p className="text-[11px] font-bold text-[#E5E7EB] leading-none">SYSTEM OP</p>
              <p className="text-[9px] font-mono text-[#6B7280] tracking-tighter mt-1">LEVEL 4 AUTH</p>
            </div>
          </div>

          {/* Quick logs & settings shortcut */}
          <div className="space-y-0.5">
            <button
              onClick={() => setCurrentTab('settings')}
              className={`w-full flex items-center gap-3 px-3 py-1.5 rounded text-left text-xs font-mono tracking-wider transition-colors ${
                currentTab === 'settings' ? 'text-[#10B981] bg-[#1F2937]' : 'text-[#9CA3AF] hover:text-[#E5E7EB] hover:bg-[#1F2937]/30'
              }`}
            >
              <Settings size={12} className="text-[#9CA3AF]" />
              <span>Settings Panel</span>
            </button>
            <button
              onClick={() => setCurrentTab('logs')}
              className={`w-full flex items-center gap-3 px-3 py-1.5 rounded text-left text-xs font-mono tracking-wider transition-colors ${
                currentTab === 'logs' ? 'text-[#10B981] bg-[#1F2937]' : 'text-[#9CA3AF] hover:text-[#E5E7EB] hover:bg-[#1F2937]/30'
              }`}
            >
              <Terminal size={12} className="text-[#9CA3AF]" />
              <span>System Logs</span>
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
}
