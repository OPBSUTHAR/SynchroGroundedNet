import React, { useState, useEffect } from 'react';
import { 
  Download, 
  Info, 
  Terminal, 
  BookOpen, 
  TrendingDown, 
  AlertTriangle, 
  CheckCircle2, 
  ChevronRight,
  ShieldCheck,
  Search,
  Check
} from 'lucide-react';
import { SHAPFeature, TokenContribution, RegulatoryCitation } from '../types';

export default function XAIGrounding() {
  // Local state for active RAG clause selection
  const [selectedCitationId, setSelectedCitationId] = useState<string>('ESA_REG');
  const [isExporting, setIsExporting] = useState<boolean>(false);
  
  // Custom terminal logging timeline
  const [terminalLogs, setTerminalLogs] = useState<string[]>([
    '[09:42:01] RECV: NEURAL_EXEC_SIGNAL_88 from space segment',
    '>> EXECUTE THRUST_VECTOR_CORRECTION(0.02, -0.01)',
    '>> TARGET_ORBIT: STABLE_SYNC_ALPHA',
    '>> AUTH_TOKEN: SHA256_A998F1_SECURE',
    '[PENDING] CROSS-REFERENCING VECTOR REGULATORY DATABASE [RAG]',
    '--------------------------------------------------',
    'GROUNDING VERDICT: COMPLIANT WITH ACTIVE STANDARDS',
    '>> COMMENCING MANEUVER DEPLOYMENT...',
  ]);

  // SHAP hardware metrics attributions list
  const shapFeatures: SHAPFeature[] = [
    { name: 'ALT_VARIANCE_RADAR', score: 0.428, percentage: 85 },
    { name: 'THERMAL_EXT_SENS_04', score: 0.291, percentage: 58 },
    { name: 'VELOCITY_VECTOR_Z', score: -0.114, percentage: 22 },
    { name: 'LATENCY_EDGE_NODE_B', score: 0.082, percentage: 16 },
  ];

  // SHAP text tokens attributions list
  const tokenContributions: TokenContribution[] = [
    { token: 'INITIATE', weight: 'mid-positive' },
    { token: 'LANDING', weight: 'mid-positive' },
    { token: 'PROCEDURE', weight: 'high-positive' },
    { token: 'WITH', weight: 'neutral' },
    { token: 'OVERRIDE', weight: 'negative' },
    { token: 'AT', weight: 'neutral' },
    { token: 'SECTOR', weight: 'high-positive' },
    { token: '7G', weight: 'mid-positive' },
    { token: 'DUE', weight: 'neutral' },
    { token: 'TO', weight: 'neutral' },
    { token: 'STABLE', weight: 'mid-positive' },
    { token: 'TELEMETRY', weight: 'high-positive' },
  ];

  // Regulatory RAG database clauses list
  const [citations, setCitations] = useState<RegulatoryCitation[]>([
    {
      id: 'ESA_REG',
      section: 'ESA REGULATION 402/2013',
      text: 'Autonomous systems shall maintain a minimum separation of 500m during orbital synchronization unless explicitly overridden by manual ground control, utilizing high-frequency radar verification arrays.',
      similarity: 0.942,
      status: 'VALIDATED'
    },
    {
      id: 'FAA_AST',
      section: 'FAA-AST SECTION 450.145',
      text: 'Correctional thrust maneuvers must be preceded by a dual-redundant hardware sensor verification if the structural variance exceeds the defined safety threshold (ST-4) or has lower confidence mappings.',
      similarity: 0.819,
      status: 'WARNING: ADVISORY_ONLY'
    },
    {
      id: 'UNCOSA',
      section: 'UNCOSA OUTER SPACE TREATY ART. VI',
      text: 'State parties bear national responsibility for activities in outer space, whether conducted by government or non-governmental entities, strictly mandating continuous interpretability records.',
      similarity: 0.455,
      status: 'VALIDATED'
    }
  ]);

  // Handle document exports
  const handleExportReport = () => {
    setIsExporting(true);
    setTimeout(() => {
      setIsExporting(false);
      alert('Report exported successfully! SynchroGroundedXAI_ESA-9921-X.json compiled on active storage terminal.');
    }, 1500);
  };

  // User selects parent correlated citation shortcuts
  const handleSelectShortcut = (citationId: string) => {
    setSelectedCitationId(citationId);
    
    // Inject active check timeline log
    const timestamp = new Date().toLocaleTimeString();
    setTerminalLogs(prev => [
      `[${timestamp}] RAG_FETCH: Selecting semantic index [${citationId}]`,
      `[${timestamp}] COMPAT_VERIFY: Vector cosine similarity = ${(citations.find(c => c.id === citationId)?.similarity || 0.8).toFixed(3)}`,
      ...prev
    ]);
  };

  // Telemetry loop simulate typing logs
  useEffect(() => {
    const logs = [
      "querying vectorized vector space indexes (RAG)...",
      "evaluating cosine distance of instruction embeddings...",
      "retrieved doc segment matching altimeter thresholds.",
      "XAI COMPLIANCY STATUS: 100% verified.",
      "logging SHAP explanation attributes to regulatory audits.",
    ];

    const interval = setInterval(() => {
      const timestamp = new Date().toLocaleTimeString();
      setTerminalLogs(prev => [
        `[${timestamp}] ${logs[Math.floor(Math.random() * logs.length)]}`,
        ...prev.slice(0, 15)
      ]);
    }, 4500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex-1 flex flex-col p-6 space-y-6 overflow-y-auto custom-scrollbar h-full relative bg-[#0B0F19]">
      
      {/* View Header with traceability IDs */}
      <div className="flex justify-between items-end bg-[#161B26] p-4 rounded-sm border border-[#1F2937]">
        <div>
          <span className="text-[10px] font-mono text-[#F59E0B] mb-1.5 block tracking-widest leading-none font-bold">
            MODULE 04 // EXPLICABLE AI &amp; POLICY VERIFICATION
          </span>
          <h2 className="text-xl font-bold text-[#E5E7EB]">Explainable AI (XAI) &amp; Regulatory Grounding</h2>
          <div className="flex items-center gap-4 text-[#9CA3AF] mt-2">
            <span className="text-[9px] font-mono bg-[#0B0F19] border border-[#1F2937] px-2 py-0.5 rounded-sm uppercase">
              TRACE_ID: ESA-9921-X
            </span>
            <span className="text-[9px] font-mono bg-[#0B0F19] border border-[#1F2937] px-2 py-0.5 rounded-sm uppercase">
              EXPLAINER: SYNAPSE_V4.2
            </span>
          </div>
        </div>

        <div>
          <button 
            onClick={handleExportReport}
            disabled={isExporting}
            className="flex items-center gap-1.5 px-4 py-2.5 bg-[#10B981]/10 hover:bg-[#10B981]/20 border border-[#10B981]/30 text-[#10B981] rounded-sm font-mono text-xs font-bold tracking-wider uppercase transition-all disabled:opacity-40 cursor-pointer"
          >
            <Download size={14} className={isExporting ? 'animate-bounce' : ''} />
            <span>{isExporting ? 'COMPILING REPORT...' : 'EXPORT SHAP REPORT'}</span>
          </button>
        </div>
      </div>

      {/* SHAP Explanatory Analytics Panel Rows */}
      <div className="grid grid-cols-12 gap-6">
        
        {/* Left Card: Hardware Telemetry Features SHAP Attributions */}
        <div className="col-span-12 lg:col-span-6 bg-[#161B26] border border-[#1F2937] p-4 rounded-sm flex flex-col justify-between">
          <div className="flex justify-between items-center mb-4 pb-2 border-b border-[#1F2937]">
            <h3 className="text-[10px] font-mono font-bold text-[#10B981] tracking-widest uppercase flex items-center gap-1.5">
              <Info size={12} /> SHAP FEATURE ATTRIBUTION: HARDWARE TELEMETRY
            </h3>
            <span className="text-[9px] font-mono text-[#9CA3AF]">TELEMETRY STREAM</span>
          </div>

          <div className="space-y-4 flex-1 flex flex-col justify-center">
            {shapFeatures.map((feat, idx) => {
              const isNegative = feat.score < 0;
              const formattedScore = isNegative ? feat.score.toString() : `+${feat.score}`;
              
              return (
                <div key={idx} className="space-y-1">
                  <div className="flex justify-between font-mono text-[11px]">
                    <span className="text-[#9CA3AF] font-bold">{feat.name}</span>
                    <span className={isNegative ? 'text-rose-400 font-bold' : 'text-[#10B981] font-bold'}>
                      {formattedScore}
                    </span>
                  </div>
                  
                  {/* Styled Dual-directional SHAP fill layout */}
                  <div className="h-4 bg-[#0B0F19] flex w-full rounded-sm border border-[#1F2937] relative overflow-hidden">
                    {isNegative ? (
                      // Align leftward/right align
                      <div className="flex justify-end w-1/2 ml-auto">
                        <div 
                          className="h-full bg-rose-500/85 rounded-l-sm" 
                          style={{ width: `${feat.percentage}%` }}
                        ></div>
                      </div>
                    ) : (
                      // Fill rightward
                      <div className="w-1/2 flex">
                        <div 
                          className="h-full bg-[#10B981]/85 rounded-r-sm" 
                          style={{ width: `${feat.percentage}%` }}
                        ></div>
                      </div>
                    )}
                    {/* Centered zero axis marker line */}
                    <div className="absolute left-1/2 top-0 w-px h-full bg-[#1F2937]"></div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-5 pt-3 border-t border-[#1F2937] flex justify-between font-mono text-[8.5px] uppercase text-[#9CA3AF] opacity-60">
            <span>Negative Attrib</span>
            <span>Neutral Axis (0.00)</span>
            <span>Positive Attrib</span>
          </div>
        </div>

        {/* Right Card: Text Tokens SHAP Attributions and correlated shortcut index */}
        <div className="col-span-12 lg:col-span-6 bg-[#161B26] border border-[#1F2937] p-4 rounded-sm flex flex-col justify-between">
          <div className="flex justify-between items-center mb-4 pb-2 border-b border-[#1F2937]">
            <h3 className="text-[10px] font-mono font-bold text-[#F59E0B] tracking-widest uppercase">
              SHAP TOKEN ATTRIBUTION: DECISION COMM LOGGER
            </h3>
            <span className="text-[9px] font-mono text-[#F59E0B]">SYSTEM COMMS</span>
          </div>

          {/* Tokens highlighted area */}
          <div className="flex flex-wrap gap-2 leading-relaxed font-mono text-xs p-3 bg-[#0B0F19] rounded-sm border border-[#1F2937]">
            {tokenContributions.map((cont, idx) => {
              let weightClass = 'border-[#1F2937] text-[#9CA3AF] bg-[#161B26]/40'; // standard neutral
              if (cont.weight === 'high-positive') {
                weightClass = 'bg-[#10B981]/25 border-[#10B981]/50 text-white font-bold';
              } else if (cont.weight === 'mid-positive') {
                weightClass = 'bg-[#10B981]/10 border-[#10B981]/30 text-[#10B981]';
              } else if (cont.weight === 'negative') {
                weightClass = 'bg-rose-500/15 border-rose-500/30 text-rose-400 font-semibold';
              }

              return (
                <span key={idx} className={`px-2 py-1 rounded-sm border ${weightClass}`}>
                  {cont.token}
                </span>
              );
            })}
          </div>

          {/* Policy citations correlation panels shortcuts */}
          <div className="mt-4">
            <h4 className="text-[10px] font-mono font-bold text-[#9CA3AF] uppercase tracking-widest mb-2.5">
              Correlated Policy Shortcuts (RAG Cosine similarity index)
            </h4>
            <div className="space-y-2">
              <button 
                onClick={() => handleSelectShortcut('ESA_REG')}
                className={`w-full flex items-center justify-between text-xs font-mono bg-[#0B0F19] p-2 hover:bg-[#161B26] text-left transition border-l-2 rounded-sm cursor-pointer border-r border-t border-b focus:outline-none ${
                  selectedCitationId === 'ESA_REG' ? 'border-l-[#10B981] border-r-[#1F2937] border-t-[#1F2937] border-b-[#1F2937] bg-[#10B981]/5' : 'border-[#1F2937]'
                }`}
              >
                <span>ESA-SAFE-REGULATION-402 (ORBITAL SYNC RELIABILITY)</span>
                <span className="text-[10px] text-[#10B981] font-bold">94.2% COSINE SIMILARITY</span>
              </button>
              <button 
                onClick={() => handleSelectShortcut('FAA_AST')}
                className={`w-full flex items-center justify-between text-xs font-mono bg-[#0B0F19] p-2 hover:bg-[#161B26] text-left transition border-l-2 rounded-sm cursor-pointer border-r border-t border-b focus:outline-none ${
                  selectedCitationId === 'FAA_AST' ? 'border-l-[#F59E0B] border-r-[#1F2937] border-t-[#1F2937] border-b-[#1F2937] bg-[#F59E0B]/5' : 'border-[#1F2937]'
                }`}
              >
                <span>FAA-AST-AMBIT-450 (REDUNDANT THRUSTER VERIFY)</span>
                <span className="text-[10px] text-[#F59E0B] font-bold">81.9% COSINE SIMILARITY</span>
              </button>
            </div>
          </div>
        </div>

      </div>

      {/* Bottom Panel: Split RAG Document viewer and input terminal */}
      <section className="bg-[#161B26] border border-[#1F2937] rounded-sm overflow-hidden animate-none">
        
        {/* Bar header */}
        <div className="flex justify-between items-center bg-[#161B26] p-3 px-4 border-b border-[#1F2937]">
          <div className="flex items-center gap-2">
            <Terminal size={14} className="text-[#10B981]" />
            <h3 className="text-[10px] font-mono font-bold tracking-widest text-[#E5E7EB] uppercase">
              VECTORIZED COMPLIANCE MONITOR [RAG TERMINAL]
            </h3>
          </div>
          <div className="flex gap-4 font-mono text-[9px] text-[#9CA3AF]/75">
            <span>RAG_RETRIEVE_OVERHEAD: 12ms</span>
            <span>VECTOR_DIMENSIONS: 1536 (Ada-002 Equivalency)</span>
          </div>
        </div>

        <div className="grid grid-cols-12 h-[320px]">
          
          {/* Left Logger window: executive systems validations */}
          <div className="col-span-12 md:col-span-6 border-r border-[#1F2937] flex flex-col font-mono text-xs bg-[#0B0F19] text-[#10B981] p-4 h-full overflow-y-auto custom-scrollbar relative">
            <span className="text-[8px] font-mono bg-[#161B26] text-[#9CA3AF] select-none absolute top-2 right-2 px-1.5 py-0.5 rounded-sm border border-[#1F2937]">
              CONSOLE: ACTIVE
            </span>
            <div className="space-y-1 mt-4">
              {terminalLogs.map((log, i) => (
                <div key={i} className="flex gap-1.5 leading-relaxed">
                  <span className="text-[#9CA3AF]/40 select-none">&gt;</span>
                  <span className={log.includes('PENDING') ? 'text-[#F59E0B] animate-pulse font-bold' : log.includes('COMPLIANT') ? 'text-[#10B981] font-bold' : 'text-[#10B981]/90'}>
                    {log}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right RAG Clauses viewer */}
          <div className="col-span-12 md:col-span-6 bg-[#0B0F19] custom-scrollbar overflow-y-auto p-4 flex flex-col gap-4">
            <span className="text-[9px] font-mono text-[#9CA3AF] uppercase tracking-widest mb-1 font-bold">
              Matching Legal Documents Semantic Clauses
            </span>
            
            <div className="space-y-3.5">
              {citations.map((cit) => {
                const isSelected = selectedCitationId === cit.id;
                let cardBorder = isSelected ? 'border-l-[#10B981] border-r-[#1F2937] border-t-[#1F2937] border-b-[#1F2937]' : 'border-[#1F2937]';
                let indicatorPip = 'bg-zinc-600';
                
                if (cit.id === 'ESA_REG') indicatorPip = 'bg-[#10B981]';
                if (cit.id === 'FAA_AST') indicatorPip = 'bg-[#F59E0B]';

                return (
                  <div 
                    key={cit.id}
                    onClick={() => setSelectedCitationId(cit.id)}
                    className={`relative pl-4 border-l-2 p-3.5 bg-[#161B26] rounded-sm cursor-pointer hover:bg-[#1F2937]/50 border transition-all ${cardBorder} ${
                      isSelected ? 'bg-[#10B981]/5 shadow-sm' : ''
                    }`}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-[10px] font-mono font-bold text-[#E5E7EB] flex items-center gap-1.5">
                        <span className={`w-1.5 h-1.5 rounded-full ${indicatorPip}`}></span>
                        {cit.section}
                      </span>
                      <span className="text-[9px] font-mono bg-[#0B0F19] text-[#10B981] px-1.5 py-0.5 rounded-sm font-bold border border-[#1F2937]">
                        SIMILARITY: {cit.similarity}
                      </span>
                    </div>
                    <p className="text-xs text-[#9CA3AF] italic leading-relaxed">
                      "{cit.text}"
                    </p>
                    <div className="mt-2.5 flex items-center justify-between text-[10px] font-mono">
                      <span className="text-zinc-500 uppercase">STATUS AUDIT</span>
                      <span className={cit.status.includes('WARNING') ? 'text-[#F59E0B]' : 'text-[#10B981]'}>
                        {cit.status}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

          </div>

        </div>

      </section>

      {/* Dynamic visualizations metrics row in bottom */}
      <div className="grid grid-cols-4 gap-4">
        
        {/* metric 1 : Model Uncertainty */}
        <div className="border border-[#1F2937] bg-[#161B26] p-3 flex flex-col justify-between rounded-sm">
          <span className="text-[9px] font-mono text-[#9CA3AF] uppercase font-bold">Model Uncertainty</span>
          <div className="flex items-end gap-1 h-8 mt-2">
            <div className="w-full bg-[#10B981]/10 h-1/4"></div>
            <div className="w-full bg-[#10B981]/25 h-2/4"></div>
            <div className="w-full bg-[#10B981]/40 h-3/4"></div>
            <div className="w-full bg-[#10B981]/20 h-1/4"></div>
            <div className="w-full bg-[#10B981]/60 h-full"></div>
          </div>
          <span className="text-[11px] font-mono text-[#10B981] mt-2 font-bold uppercase">LOW UNCERTAINTY (0.12)</span>
        </div>

        {/* metric 2 : Grounding Drift */}
        <div className="border border-[#1F2937] bg-[#161B26] p-3 flex flex-col justify-between rounded-sm">
          <span className="text-[9px] font-mono text-[#9CA3AF] uppercase font-bold">Grounding Drift Delta</span>
          <div className="text-lg font-mono font-bold text-[#F59E0B] mt-1">-4.2%</div>
          <span className="text-[10px] font-sans text-[#9CA3AF] opacity-60 leading-none">STABLE CONSTRAINTS TREND</span>
        </div>

        {/* metric 3 : Citation Overlap */}
        <div className="border border-[#1F2937] bg-[#161B26] p-3 flex flex-col justify-between rounded-sm">
          <span className="text-[9px] font-mono text-[#9CA3AF] uppercase font-bold">Citation overlap index</span>
          <div className="text-lg font-mono font-bold text-[#E5E7EB] mt-1">
            22 <span className="text-xs text-[#9CA3AF] font-normal">CLAUSES</span>
          </div>
          <span className="text-[10px] font-sans text-[#9CA3AF] opacity-60 leading-none">ACROSS 4 JURISDICTIONS</span>
        </div>

        {/* metric 4 : XAI Performance */}
        <div className="border border-[#1F2937] bg-[#161B26] p-3 flex flex-col justify-between rounded-sm relative overflow-hidden">
          <div className="absolute right-0 bottom-0 opacity-10 pointer-events-none select-none">
            <svg width="60" height="30" viewBox="0 0 60 30">
              <path d="M0,30 L10,25 L20,28 L30,15 L40,18 L50,5 L60,2" fill="none" stroke="#10B981" strokeWidth="2" />
            </svg>
          </div>
          <span className="text-[9px] font-mono text-[#9CA3AF] uppercase font-bold">XAI CORE FAITHFULNESS</span>
          <div className="text-lg font-mono font-bold text-[#10B981] mt-1">0.992</div>
          <span className="text-[10px] font-sans text-[#9CA3AF] opacity-60 leading-none">FAITHFULNESS TRUST INDEX</span>
        </div>

      </div>

    </div>
  );
}
