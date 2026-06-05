import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import SemanticAlignment from './components/SemanticAlignment';
import EdgeOrchestration from './components/EdgeOrchestration';
import PhysicalVerification from './components/PhysicalVerification';
import XAIGrounding from './components/XAIGrounding';
import { KGNode, SemanticMatch, DomainType } from './types';
import { 
  Sliders, 
  Terminal, 
  ShieldCheck, 
  CheckCircle2, 
  Settings as SettingsIcon,
  HelpCircle,
  AlertTriangle,
  Activity,
  UserCheck
} from 'lucide-react';

export default function App() {
  // Navigation
  const [currentTab, setCurrentTab] = useState<string>('alignment');
  
  // Shared text filter
  const [searchText, setSearchText] = useState<string>('');

  // Critical telemetry metrics
  const [safetyViolations, setSafetyViolations] = useState<number>(0.0);
  const [decisionLatency, setDecisionLatency] = useState<number>(124);
  const [computeMode, setComputeMode] = useState<'Low Overhead' | 'Balanced' | 'Maximum'>('Low Overhead');
  const [interpretabilityScore, setInterpretabilityScore] = useState<number>(94.6);

  // High-fidelity active resyncing animation state
  const [isResyncing, setIsResyncing] = useState<boolean>(false);
  const [syncAlert, setSyncAlert] = useState<string | null>(null);

  // Shared state of entities and NLP matches for full bidirectional state syncing!
  const [nodes, setNodes] = useState<KGNode[]>([
    { 
      id: 'SAT_CORE_01', 
      neo4jId: '#490212', 
      label: 'SAT_CORE_01', 
      domain: 'SPACE_ASSET', 
      latency_ms: 0.42, 
      uptime_rel: 99.999, 
      cross_align_id: 'CI_AL_900', 
      metadata: "{ orbit: 'LEO', vendor: 'Northlink', altitude: '542km' }", 
      x: 200, 
      y: 200 
    },
    { 
      id: 'BUS_29B', 
      neo4jId: '#490213', 
      label: 'BUS_29B', 
      domain: 'POWER_GRID', 
      latency_ms: 2.18, 
      uptime_rel: 84.212, 
      cross_align_id: 'CI_AL_901', 
      metadata: "{ load: '14MW', health: 'DEGRADED', cellCount: 32 }", 
      x: 400, 
      y: 280, 
      alert: true 
    },
    { 
      id: 'BUS_31C', 
      neo4jId: '#490214', 
      label: 'BUS_31C', 
      domain: 'POWER_GRID', 
      latency_ms: 1.04, 
      uptime_rel: 99.100, 
      cross_align_id: 'CI_AL_902', 
      metadata: "{ load: '8MW', health: 'STABLE', frequency: '50Hz' }", 
      x: 500, 
      y: 400 
    },
    { 
      id: 'GND_ST_ALFA', 
      neo4jId: '#490215', 
      label: 'GND_ST_ALFA', 
      domain: 'COMM_INFRA', 
      latency_ms: 12.4, 
      uptime_rel: 99.982, 
      cross_align_id: 'CI_AL_903', 
      metadata: "{ zone: 'US-EAST-1', prot: 'AES-256', txPower: '400W' }", 
      x: 300, 
      y: 400 
    },
  ]);

  const [matches, setMatches] = useState<SemanticMatch[]>([
    { rawString: "Reroute power to sector 7 via secondary bus linkage", mappedEntityId: "BUS_29B", confidence: 98.7 },
    { rawString: "Initiate thermal cooling cycle on orbital array", mappedEntityId: "SAT_CORE_01", confidence: 94.2 },
    { rawString: "Check latency on ground station downlink", mappedEntityId: "GND_ST_ALFA", confidence: 82.1 },
    { rawString: "Synchronize internal clocks across all mesh nodes", mappedEntityId: "MESH_SYNC_SVR", confidence: 79.5 },
  ]);

  // Initiate resync action trigger
  const handleInitiateResync = () => {
    setIsResyncing(true);
    setSyncAlert("RE-CALIBRATING MULTI-SEGMENT TOPOLOGIES...");
    
    setTimeout(() => {
      // randomly adjust stats slightly for high-fidelity interactive feel
      setDecisionLatency(Math.floor(115 + Math.random() * 15));
      setInterpretabilityScore(parseFloat((93 + Math.random() * 5).toFixed(1)));
      
      // balance node uptime values
      setNodes(prev => 
        prev.map(node => ({
          ...node,
          latency_ms: parseFloat((node.latency_ms + (Math.random() - 0.5) * 0.1).toFixed(2)),
          uptime_rel: parseFloat(Math.min(100, Math.max(80, node.uptime_rel + (Math.random() - 0.5) * 0.5)).toFixed(3))
        }))
      );

      setIsResyncing(false);
      setSyncAlert("ALIGNMENT COMPLETED SUCCESSFULLY.");
      
      // clear alert
      setTimeout(() => setSyncAlert(null), 2500);
    }, 1200);
  };

  // Shared auxiliary settings state variables
  const [solverEpsilon, setSolverEpsilon] = useState<number>(0.0001);
  const [lagrangeBaserate, setLagrangeBaserate] = useState<number>(0.42);
  const [shapWeights, setShapWeights] = useState<number>(0.92);
  const [isComplianceStrict, setIsComplianceStrict] = useState<boolean>(true);
  const [isEsaRestricted, setIsEsaRestricted] = useState<boolean>(true);
  
  // Shared auxiliary system logs state list
  const [systemLogs, setSystemLogs] = useState<Array<{time: string, tag: string, msg: string, status: 'INFO' | 'SUCCESS' | 'WARN' | 'ERROR'}>>([
    { time: '09:44:02', tag: 'GUROBI', msg: 'Solver validated active boundaries in 1.48ms. No violations.', status: 'SUCCESS' },
    { time: '09:43:55', tag: 'TIME-LLM', msg: 'Embedding matrix re-computed against latest LLaMA-based telemetry tokens.', status: 'INFO' },
    { time: '09:42:11', tag: 'MARL', msg: 'Constraint breach detected at [BUS_29B]. Lagrangian reweight core active.', status: 'WARN' },
    { time: '09:41:20', tag: 'KNOWLEDGE-GRAPH', msg: 'Neo4j active memory shards linked with SPACE_ASSETS database successfully.', status: 'SUCCESS' },
    { time: '09:38:04', tag: 'SYSTEM', msg: 'SynchroGrounded-Net secure kernel V2.4 initialized on port 3000.', status: 'INFO' },
  ]);

  const [activeLogFilter, setActiveLogFilter] = useState<'ALL' | 'INFO' | 'WARN' | 'ERROR'>('ALL');

  const filteredLogs = systemLogs.filter(log => {
    if (activeLogFilter === 'ALL') return true;
    return log.status === activeLogFilter || (activeLogFilter === 'WARN' && log.status === 'WARN');
  });

  const handleApplySettings = (e: React.FormEvent) => {
    e.preventDefault();
    handleInitiateResync();
    
    // Append settings log
    const timestamp = new Date().toLocaleTimeString();
    setSystemLogs(prev => [
      { time: timestamp, tag: 'SETTINGS', msg: `Applied parameters: Epsilon = ${solverEpsilon}, Lambda baserate = ${lagrangeBaserate}, Strict Compliance = ${isComplianceStrict}`, status: 'SUCCESS' },
      ...prev
    ]);
  };

  const handleClearLogs = () => {
    setSystemLogs([]);
  };

  return (
    <div className="bg-[#0B0F19] text-[#D1D5DB] min-h-screen font-sans flex antialiased select-none selection:bg-[#10b981]/30">
      
      {/* Sidebar - Always persistent */}
      <Sidebar 
        currentTab={currentTab} 
        setCurrentTab={setCurrentTab} 
        onResync={handleInitiateResync}
        isResyncing={isResyncing}
      />

      {/* Main Panel Content - Adjusted offsets */}
      <div className="flex-1 pl-64 flex flex-col min-h-screen">
        
        {/* Dynamic header tracker indicators dashboard */}
        <Header 
          searchText={searchText}
          setSearchText={setSearchText}
          metrics={{
            safetyViolations,
            decisionLatency,
            computeMode,
            interpretabilityScore
          }}
          setComputeMode={setComputeMode}
          title={
            currentTab === 'alignment' ? 'Semantic Alignment [CI-KG]' :
            currentTab === 'orchestration' ? 'Edge Orchestration [TIME-LLM]' :
            currentTab === 'verification' ? 'Physical Verification [Gurobi]' :
            currentTab === 'grounding' ? 'Explainable AI [SHAP/RAG]' :
            currentTab === 'settings' ? 'Configure Settings' : 'System Event Logs'
          }
        />

        {/* Sync alert banners indicator */}
        {syncAlert && (
          <div className="mx-6 p-3 bg-[#10b981]/10 border border-[#10b981]/30 text-[#4edea3] font-mono text-xs font-bold tracking-wider rounded uppercase animate-pulse flex items-center justify-between">
            <div className="flex items-center gap-2">
              <CheckCircle2 size={14} />
              <span>{syncAlert}</span>
            </div>
            <span className="text-[10px] opacity-75">TICK: OK</span>
          </div>
        )}

        {/* Dynamic Navigation Views */}
        <div className="flex-1 pb-10">
          {currentTab === 'alignment' && (
            <SemanticAlignment 
              searchText={searchText}
              initialNodes={nodes}
              initialMatches={matches}
            />
          )}

          {currentTab === 'orchestration' && (
            <EdgeOrchestration />
          )}

          {currentTab === 'verification' && (
            <PhysicalVerification />
          )}

          {currentTab === 'grounding' && (
            <XAIGrounding />
          )}

          {currentTab === 'settings' && (
            <div className="p-6 max-w-3xl space-y-6">
              
              <div className="bg-[#161B26] p-6 border border-[#1F2937] rounded relative">
                <div className="flex items-center gap-2.5 pb-3 border-b border-[#1F2937] mb-6">
                  <SettingsIcon className="text-[#ffb95f]" size={18} />
                  <h3 className="text-sm font-mono font-bold tracking-widest text-[#E5E7EB] uppercase">
                    Model &amp; Solver Hyperparameter Calibration
                  </h3>
                </div>

                <form onSubmit={handleApplySettings} className="space-y-6">
                  {/* Calibrator Sliders 1: Solver Epsilon */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center text-xs font-mono">
                      <span className="text-[#9CA3AF] font-bold">DETERMINISTIC SOLVER EPSILON LIMIT</span>
                      <span className="text-[#10B981] font-bold">{solverEpsilon}</span>
                    </div>
                    <input 
                      type="range"
                      min="0.00001"
                      max="0.001"
                      step="0.00005"
                      value={solverEpsilon}
                      onChange={(e) => setSolverEpsilon(parseFloat(e.target.value))}
                      className="w-full accent-[#10b981] bg-[#080f14] h-1.5 rounded-full"
                    />
                    <p className="text-[10px] text-[#6B7280]">
                      Tolerances thresholds before mathematical solvers flag numerical deviations as violations.
                    </p>
                  </div>

                  {/* Calibrator Sliders 2: Lagrange Multiplier Baserate */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center text-xs font-mono">
                      <span className="text-[#9CA3AF] font-bold">LAGRANGIAN MULTIPLIER BASEWEIGHT (λ)</span>
                      <span className="text-[#F59E0B] font-bold">{lagrangeBaserate}</span>
                    </div>
                    <input 
                      type="range"
                      min="0.10"
                      max="2.00"
                      step="0.05"
                      value={lagrangeBaserate}
                      onChange={(e) => setLagrangeBaserate(parseFloat(e.target.value))}
                      className="w-full accent-[#10b981] bg-[#080f14] h-1.5 rounded-full"
                    />
                    <p className="text-[10px] text-[#6B7280]">
                      Baseline scaling weights allocated for multi-agent Lagrangian penalty loops during constraint repairs.
                    </p>
                  </div>

                  {/* Calibrator Sliders 3: SHAP Weights */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center text-xs font-mono">
                      <span className="text-[#9CA3AF] font-bold">SHAP CONFIDENCE COVARIANCE WEIGHTS</span>
                      <span className="text-[#10B981] font-bold">{shapWeights}</span>
                    </div>
                    <input 
                      type="range"
                      min="0.50"
                      max="0.99"
                      step="0.01"
                      value={shapWeights}
                      onChange={(e) => setShapWeights(parseFloat(e.target.value))}
                      className="w-full accent-[#10b981] bg-[#080f14] h-1.5 rounded-full"
                    />
                    <p className="text-[10px] text-[#6B7280]">
                      Averaging threshold to filter random telemetry noise from explainability attribution maps.
                    </p>
                  </div>

                  {/* Toggle switches checkboxes */}
                  <div className="border-t border-[#1F2937] pt-4 space-y-4">
                    
                    {/* Compliance rule */}
                    <div className="flex items-center justify-between">
                      <div className="flex flex-col gap-0.5">
                        <span className="text-xs font-mono font-bold text-[#E5E7EB] uppercase">Strict Regulatory GDPR Grounding</span>
                        <span className="text-[10px] text-[#6B7280]">Enforce strict data privacy layers across mesh networks.</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setIsComplianceStrict(!isComplianceStrict)}
                        className={`w-9 h-5 rounded-full relative transition-all duration-200 focus:outline-none ${
                          isComplianceStrict ? 'bg-[#10b981]' : 'bg-[#1F2937]'
                        }`}
                      >
                        <div className={`absolute w-3.5 h-3.5 rounded-full bg-[#E5E7EB] top-0.5 transition-all duration-200 ${
                          isComplianceStrict ? 'left-5' : 'left-0.5'
                        }`}></div>
                      </button>
                    </div>

                    {/* ESA Restricted */}
                    <div className="flex items-center justify-between">
                      <div className="flex flex-col gap-0.5">
                        <span className="text-xs font-mono font-bold text-[#E5E7EB] uppercase">ESA Outer Space Treaty Compliance Verification</span>
                        <span className="text-[10px] text-[#6B7280]">Authorize strict European Space Agency altitude limits rules.</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setIsEsaRestricted(!isEsaRestricted)}
                        className={`w-9 h-5 rounded-full relative transition-all duration-200 focus:outline-none ${
                          isEsaRestricted ? 'bg-[#10b981]' : 'bg-[#1F2937]'
                        }`}
                      >
                        <div className={`absolute w-3.5 h-3.5 rounded-full bg-[#E5E7EB] top-0.5 transition-all duration-200 ${
                          isEsaRestricted ? 'left-5' : 'left-0.5'
                        }`}></div>
                      </button>
                    </div>

                  </div>

                  <div className="pt-4 flex gap-4">
                    <button
                      type="submit"
                      className="px-6 py-2.5 bg-[#10b981] hover:bg-[#10b981]/90 text-black rounded text-xs font-mono font-bold active:scale-95 transition-all uppercase tracking-widest cursor-pointer"
                    >
                      COMMIT CALIBRATION PLANS
                    </button>
                  </div>
                </form>
              </div>

            </div>
          )}

          {currentTab === 'logs' && (
            <div className="p-6 space-y-6">
              
              <div className="bg-[#161B26] border border-[#1F2937] rounded overflow-hidden">
                <div className="bg-[#1F2937] p-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-[#1F2937]">
                  <div className="flex items-center gap-2.5">
                    <Terminal size={16} className="text-[#10B981]" />
                    <h3 className="text-xs font-mono font-bold tracking-widest text-[#E5E7EB] uppercase">
                      Synchro-Net Infrastructure Logs Reader
                    </h3>
                  </div>

                  {/* Logging filters and actions row */}
                  <div className="flex flex-wrap items-center gap-2 font-mono text-[10px]">
                    {(['ALL', 'INFO', 'WARN', 'ERROR'] as const).map(f => (
                      <button
                        key={f}
                        onClick={() => setActiveLogFilter(f)}
                        className={`px-3 py-1 border rounded uppercase font-bold transition-all ${
                          activeLogFilter === f
                            ? 'bg-[#10b981]/25 text-[#10B981] border-[#10B981]/40'
                            : 'bg-[#1F2937] border-zinc-700 text-[#9CA3AF] hover:text-white'
                        }`}
                      >
                        {f}
                      </button>
                    ))}
                    <div className="h-4 w-px bg-zinc-700 mx-2"></div>
                    <button 
                      onClick={handleClearLogs}
                      className="bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/30 px-3 py-1 rounded uppercase font-bold"
                    >
                      CLEAR FILE LOGS
                    </button>
                  </div>
                </div>

                {/* Logs terminal box list */}
                <div className="p-4 bg-black/95 font-mono text-xs leading-relaxed space-y-2.5 max-h-[500px] overflow-y-auto custom-scrollbar uppercase">
                  {filteredLogs.length === 0 ? (
                    <div className="text-center py-10 text-[#6B7280]">
                      No active telemetry log reports indexed.
                    </div>
                  ) : (
                    filteredLogs.map((log, idx) => {
                      let statusClass = 'text-[#9CA3AF]';
                      if (log.status === 'SUCCESS') statusClass = 'text-[#10B981]';
                      if (log.status === 'WARN') statusClass = 'text-[#F59E0B]';
                      if (log.status === 'ERROR') statusClass = 'text-rose-400';
                      
                      return (
                        <div key={idx} className="flex gap-4 border-b border-zinc-900/40 pb-2 hover:bg-zinc-900/35 p-1 transition">
                          <span className="text-zinc-600 shrink-0 select-none">[{log.time}]</span>
                          <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold uppercase shrink-0 border h-fit ${
                            log.status === 'SUCCESS' ? 'bg-[#10b981]/15 border-[#10b981]/40 text-[#10B981]' :
                            log.status === 'WARN' ? 'bg-[#ffb95f]/15 border-[#ffb95f]/40 text-[#F59E0B]' :
                            log.status === 'ERROR' ? 'bg-rose-500/15 border-rose-500/40 text-rose-400' :
                            'bg-zinc-800 border-zinc-700 text-zinc-400'
                          }`}>
                            {log.tag}
                          </span>
                          <span className={statusClass}>{log.msg}</span>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>

            </div>
          )}
        </div>

      </div>

    </div>
  );
}
