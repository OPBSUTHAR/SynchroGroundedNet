import React, { useState, useEffect } from 'react';
import { 
  Search, 
  Activity, 
  AlertTriangle, 
  Clock, 
  Globe, 
  ShieldAlert,
  Cpu,
  BarChart4,
  CheckCircle2
} from 'lucide-react';

interface HeaderProps {
  searchText: string;
  setSearchText: (text: string) => void;
  metrics: {
    safetyViolations: number;
    decisionLatency: number;
    computeMode: 'Low Overhead' | 'Balanced' | 'Maximum';
    interpretabilityScore: number;
  };
  setComputeMode: (mode: 'Low Overhead' | 'Balanced' | 'Maximum') => void;
  title: string;
}

export default function Header({ 
  searchText, 
  setSearchText, 
  metrics, 
  setComputeMode,
  title 
}: HeaderProps) {
  const [liveLatency, setLiveLatency] = useState(metrics.decisionLatency);

  // Fluctuating metric simulation to bring the dashboard to life!
  useEffect(() => {
    const timer = setInterval(() => {
      setLiveLatency((prev) => {
        const offset = Math.floor(Math.random() * 7) - 3; // -3 to +3
        const next = prev + offset;
        return next > 145 ? 145 : next < 110 ? 110 : next;
      });
    }, 2500);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="w-full flex flex-col mb-4 bg-[#0B0F19]">
      {/* Top Application Bar */}
      <header className="h-16 border-b border-[#1F2937] bg-[#161B26] flex items-center justify-between px-6">
        <div className="flex items-center gap-4">
          {/* Query Semantic Input */}
          <div className="relative flex items-center bg-[#0B0F19] border border-[#1F2937] px-3 py-1.5 w-80 rounded-sm">
            <Search className="text-[#10B981] mr-2" size={16} />
            <input
              type="text"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              className="bg-transparent border-none focus:outline-none focus:ring-0 text-xs font-mono w-full text-[#E5E7EB] placeholder-[#6B7280] uppercase"
              placeholder="SEARCH SEMANTIC NODES..."
            />
          </div>
          <div className="h-4 w-px bg-[#1F2937]"></div>
          <h2 className="text-sm font-semibold tracking-widest text-[#E5E7EB] uppercase">
            ORCHESTRATOR <span className="text-[#10B981] font-mono text-xs ml-2">[{title}]</span>
          </h2>
        </div>

        {/* Diagnostic Status Indicators */}
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-4 text-[#9CA3AF]">
            <button title="Heartbeat Telemetry" className="p-1 hover:bg-[#1F2937] rounded hover:text-[#10B981] transition-all">
              <Activity size={18} className="animate-pulse" />
            </button>
            <button title="Anomalies/Alerts Log" className="p-1 hover:bg-[#1F2937] rounded hover:text-[#F59E0B] transition-all relative">
              <AlertTriangle size={18} className="text-[#F59E0B]" />
              <span className="absolute top-0.5 right-0.5 w-1.5 h-1.5 bg-[#F59E0B] rounded-full animate-ping"></span>
            </button>
            <button title="Real-time Synchronization Clock" className="p-1 hover:bg-[#1F2937] rounded hover:text-white transition-all">
              <Clock size={18} />
            </button>
            <button title="Network Infrastructure Topology" className="p-1 hover:bg-[#1F2937] rounded hover:text-[#10B981] transition-all">
              <Globe size={18} />
            </button>
          </div>
          <div className="h-8 w-px bg-[#1F2937]"></div>
          <div className="flex items-center gap-2 px-3 py-1 bg-[#10b981]/10 border border-[#10b981]/25 text-[#10B981] font-mono text-[10px] tracking-widest uppercase rounded-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse"></span>
            ENV: PRODUCTION
          </div>
        </div>
      </header>

      {/* 4 Critical System KPI Metrics Panel */}
      <div className="grid grid-cols-4 gap-4 px-6 pt-4">
        
        {/* KPI 1 : Safety Constraint Violations */}
        <div className="bg-[#161B26] border border-[#1F2937] p-3.5 flex flex-col justify-between relative group overflow-hidden rounded-sm">
          <div className="absolute right-3 top-3 opacity-15 text-[#10B981] group-hover:scale-110 transition-transform">
            <CheckCircle2 size={36} />
          </div>
          <p className="text-[10px] font-mono tracking-wider text-[#9CA3AF] uppercase">
            Safety Violations
          </p>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="text-2xl font-mono font-bold text-[#10B981]">
              {metrics.safetyViolations.toFixed(1)}%
            </span>
            <span className="text-[9px] font-mono text-xs bg-[#10B981]/15 text-[#10B981] px-1.5 py-0.5 rounded-sm">
              DETERMINISTIC STABLE
            </span>
          </div>
          <p className="text-[10px] text-[#6B7280] mt-2 leading-tight">
            Zero-risk certified Gurobi verification loop
          </p>
        </div>

        {/* KPI 2 : Decision Latency */}
        <div className="bg-[#161B26] border border-[#1F2937] p-3.5 flex flex-col justify-between relative group overflow-hidden rounded-sm">
          <div className="absolute right-3 top-3 opacity-15 text-[#10B981] group-hover:scale-110 transition-transform">
            <Clock size={36} />
          </div>
          <p className="text-[10px] font-mono tracking-wider text-[#9CA3AF] uppercase">
            Real-Time Query Latency
          </p>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="text-2xl font-mono font-bold text-[#10B981] tabular-nums">
              &lt; {liveLatency} ms
            </span>
            <span className="text-[9px] font-mono text-xs bg-[#10B981]/15 text-[#10B981] px-1.5 py-0.5 rounded-sm">
              TIME-LLM CORE
            </span>
          </div>
          <p className="text-[10px] text-[#6B7280] mt-2 leading-tight">
            Reprogrammed multi-temporal sub-150ms delay
          </p>
        </div>

        {/* KPI 3 : Edge Compute state switcher */}
        <div className="bg-[#161B26] border border-[#1F2937] p-3.5 flex flex-col justify-between relative group overflow-hidden rounded-sm">
          <div className="absolute right-3 top-3 opacity-15 text-[#F59E0B] group-hover:scale-110 transition-transform">
            <Cpu size={36} />
          </div>
          <p className="text-[10px] font-mono tracking-wider text-[#9CA3AF] uppercase">
            Edge Core Overhead state
          </p>
          <div className="mt-1 flex items-center justify-between">
            <div className="flex gap-1.5">
              {(['Low Overhead', 'Balanced', 'Maximum'] as const).map((mode) => (
                <button
                  key={mode}
                  onClick={() => setComputeMode(mode)}
                  className={`text-[9px] font-semibold px-2 py-1 rounded transition-all font-mono uppercase cursor-pointer ${
                    metrics.computeMode === mode 
                      ? 'bg-[#10b981]/20 text-[#10B981] border border-[#10B981]/35'
                      : 'bg-[#0B0F19] text-[#9CA3AF] opacity-80 hover:opacity-100 hover:bg-[#1F2937] border border-[#1F2937]'
                  }`}
                >
                  {mode.split(' ')[0]}
                </button>
              ))}
            </div>
          </div>
          <p className="text-[10px] text-[#6B7280] mt-2.5 leading-tight">
            Onboard energy optimization mode selector
          </p>
        </div>

        {/* KPI 4 : Traceability Score */}
        <div className="bg-[#161B26] border border-[#1F2937] p-3.5 flex flex-col justify-between relative group overflow-hidden rounded-sm">
          <div className="absolute right-3 top-3 opacity-15 text-[#10B981] group-hover:scale-110 transition-transform">
            <BarChart4 size={36} />
          </div>
          <p className="text-[10px] font-mono tracking-wider text-[#9CA3AF] uppercase">
            Traceability Score (XAI)
          </p>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="text-2xl font-mono font-bold text-[#E5E7EB]">
              {metrics.interpretabilityScore.toFixed(1)}%
            </span>
            <span className="text-[9px] font-mono text-xs bg-[#10B981]/10 text-[#10B981] px-1.5 py-0.5 rounded-sm">
              SHAP &amp; RAG
            </span>
          </div>
          <p className="text-[10px] text-[#6B7280] mt-2 leading-tight">
            High explainability confidence score
          </p>
        </div>

      </div>
    </div>
  );
}
