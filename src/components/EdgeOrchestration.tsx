import React, { useState, useEffect, useRef } from 'react';
import { 
  Activity, 
  Terminal, 
  Layers, 
  Zap, 
  Radio, 
  Play, 
  Pause,
  Sliders,
  ShieldCheck,
  ChevronRight
} from 'lucide-react';
import { SignalState, SystemLog } from '../types';

export default function EdgeOrchestration() {
  // Config States
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [isAutopilot, setIsAutopilot] = useState<boolean>(true);
  const [isEncrypted, setIsEncrypted] = useState<boolean>(false);
  
  // Real-time chart telemetry (UAV Speed step chart coordinate points)
  const [uavSpeed, setUavSpeed] = useState<number>(84.2);
  const [uavStreamPoints, setUavStreamPoints] = useState<number[]>([
    35, 35, 25, 25, 15, 15, 28, 28, 5, 5, 20, 20, 18, 18, 30, 30, 12, 12, 22, 22
  ]);

  // Battery Power Cells Topology states (32 cells)
  const [cellVoltages, setCellVoltages] = useState<number[]>(
    Array.from({ length: 32 }, () => parseFloat((3.6 + Math.random() * 0.5).toFixed(2)))
  );
  const [selectedCell, setSelectedCell] = useState<number | null>(12);

  // Sat link array state
  const [links, setLinks] = useState<SignalState[]>([
    { name: 'STARLINK_V2_NORTH', strength: 88, status: 'active' },
    { name: 'IRIDIUM_NEXT_CONSTELL', strength: 42, status: 'active' },
    { name: 'GEO_BACKHAUL_01', strength: 12, status: 'warning' }
  ]);

  // Scrolling Terminals message lists
  const [timeLlmLogs, setTimeLlmLogs] = useState<string[]>([
    'Initializing telemetry-to-language tokenization...',
    '[0.842, 0.129, 0.442] -> High-velocity pitch correction required',
    'TIME-LLM: Prototype generated: "Stable trajectory expected"',
    'Anomaly detected in satellite burst sequence',
    'Cross-referencing MARL policy with historical drift',
  ]);

  const [marlLogs, setMarlLogs] = useState<string[]>([
    '[T+142.09] ACTION: THRUST_VECTOR_ALIGN(node_4, node_7)',
    '[T+142.11] CONSTRAINT_VIOLATION: MAX_HEAT_LIMIT_EXCEEDED',
    '[T+142.12] LAGRANGIAN_ADJUSTMENT: λ=0.42 -> λ=0.88',
    '[T+142.34] OPTIMIZER: AdamW step completion 4.2ms',
    '[T+142.45] STATE: Coherence achieved under critical sub-separation constraints',
  ]);

  const timeLlmEndRef = useRef<HTMLDivElement>(null);
  const marlEndRef = useRef<HTMLDivElement>(null);

  // Telemetry stream simulated ticking
  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      // 1. Update UAV Stream Points
      setUavStreamPoints((prev) => {
        const nextPoints = [...prev.slice(1)];
        const lastVal = prev[prev.length - 1];
        const variance = Math.floor(Math.random() * 11) - 5; // -5 to +5
        const newVal = Math.max(2, Math.min(38, lastVal + variance));
        
        // Match numerical speed output
        const nextSpeed = parseFloat((80 + (40 - newVal) * 0.5 + Math.random()).toFixed(1));
        setUavSpeed(nextSpeed);
        
        return [...nextPoints, newVal];
      });

      // 2. Tweak grid of 32 battery voltages
      setCellVoltages((prev) => 
        prev.map((v, idx) => {
          // slight float drift
          const delta = (Math.random() - 0.5) * 0.04;
          const nextVal = parseFloat(Math.max(2.8, Math.min(4.2, v + delta)).toFixed(2));
          return nextVal;
        })
      );

      // 3. Tweak Sat Link strengths
      setLinks((prev) => 
        prev.map(link => {
          const delta = Math.floor(Math.random() * 5) - 2;
          let nextStrength = Math.max(5, Math.min(100, link.strength + delta));
          let status = link.status;
          if (nextStrength < 20) {
            status = 'warning';
          } else if (nextStrength < 50) {
            status = 'degraded';
          } else {
            status = 'active';
          }
          return { ...link, strength: nextStrength, status };
        })
      );

      // 4. Time-LLM random terminal logs
      const phrases = [
        "Normalizing input space for agent_delta covariance matrices",
        "Executing attention-masking layers on high-frequency noise bands",
        "Tokenizing pitch-yaw-roll vector ensembles in SAGIN space",
        "Map-Reduce: Reducing spatial uncertainty vectors to 0.021",
        "TIME-LLM: Output protocol generated: 'Dynamic path-flow corrective update'",
        "Anomaly detected on Irid_Next thermal telemetry: resolving...",
        "Cross-aligning multi-agent reinforcement policies for swarm nodes",
        "Attention node #04 monitoring cell core 012 charge ratio",
        "MARL: Evaluating state space dimensions of 14 separate nodes",
      ];
      setTimeLlmLogs(prev => [...prev.slice(-30), `[${new Date().toLocaleTimeString()}] ${phrases[Math.floor(Math.random() * phrases.length)]}`]);

      // 5. MARL logs
      const marlActions = [
        "POLICY_UPDATE: Reward scaling factor normalized to 0.941",
        "LAGRANGIAN_MULT: Dual variable tuning for minimal safety buffers",
        "NODE_SYNC: Broadcasting parameter weights to edge workers (4ms latency)",
        "CONSTRAINTS: Enforcing sub-separation distance thresholds",
        "ADAMW_OPTIMIZER: Completed learning step in 4.12ms",
        "STATE_SPACE: Expanding neural core arrays for spatial coherence",
        "ACTION: AD_ROLL_ROLLBACK(-0.012rad) committed on wing-flaps",
        "LAGRANGIAN STATE: Resolved margin delta. System strictly stable",
      ];
      setMarlLogs(prev => [...prev.slice(-30), `[T+${(Date.now() / 1000 % 1000).toFixed(2)}] ${marlActions[Math.floor(Math.random() * marlActions.length)]}`]);

    }, 1500);

    return () => clearInterval(interval);
  }, [isPlaying]);

  // Autoscroll terminals
  useEffect(() => {
    timeLlmEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [timeLlmLogs]);

  useEffect(() => {
    marlEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [marlLogs]);

  // Click on topological power core triggers failure mapping
  const handleCellClick = (idx: number) => {
    setSelectedCell(idx);
    
    // Inject log manually of power cells re-routing
    const logTime = new Date().toLocaleTimeString();
    setTimeLlmLogs(prev => [...prev, `[${logTime}] INTERACTION: Selected Cell Core #${idx + 1}. Balancing voltage: ${cellVoltages[idx]}V.`]);
    setMarlLogs(prev => [...prev, `[T+PROMPT] RE-ROUTING POWER LOAD to cell core #${idx + 1}. Bounded optimization check complete.`]);
  };

  // Build SVG Path sequence from points stream for step-chart
  const buildSvgPath = () => {
    let path = `M 0 ${uavStreamPoints[0]}`;
    const stepWidth = 400 / (uavStreamPoints.length - 1);
    for (let i = 1; i < uavStreamPoints.length; i++) {
      const prevX = (i - 1) * stepWidth;
      const nextX = i * stepWidth;
      const prevY = uavStreamPoints[i - 1];
      const nextY = uavStreamPoints[i];
      // Step horizontal straight then step vertically
      path += ` L ${nextX} ${prevY} L ${nextX} ${nextY}`;
    }
    return path;
  };

  return (
    <div className="flex-1 flex flex-col p-6 space-y-6 overflow-y-auto custom-scrollbar h-full relative bg-[#0B0F19]">
      
      {/* Top Section Toolbar */}
      <div className="bg-[#161B26] border border-[#1F2937] p-4 rounded-sm flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Zap className="text-[#F59E0B]" size={16} />
          <h3 className="text-xs font-mono font-bold tracking-widest text-[#E5E7EB]">
            LIGHTWEIGHT EDGE TASK ORCHESTRATION &amp; TELEMETRY
          </h3>
        </div>
        <div className="flex items-center gap-4">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-[#10B981]/10 border border-[#10B981]/30 hover:bg-[#10B981]/20 text-[#10B981] rounded-sm font-mono text-[10px] tracking-wider uppercase transition-all cursor-pointer"
          >
            {isPlaying ? (
              <>
                <Pause size={12} /> <span>PAUSE TELEMETRY</span>
              </>
            ) : (
              <>
                <Play size={12} /> <span>RESUME STREAM</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Dynamic Telemetry Columns */}
      <section className="grid grid-cols-12 gap-6">
        
        {/* Graph 1: UAV Speed Step Chart */}
        <div className="col-span-12 lg:col-span-4 bg-[#161B26] border border-[#1F2937] p-4 flex flex-col relative overflow-hidden group rounded-sm">
          <div className="flex justify-between items-center mb-3">
            <span className="text-[10px] font-mono font-bold text-[#10B981] tracking-widest uppercase">
              UAV_VELOCITY_STREAM [SAGIN-CPN]
            </span>
            <span className="text-sm font-mono font-bold text-[#E5E7EB] tabular-nums">
              {uavSpeed} m/s
            </span>
          </div>
          
          <div className="flex-1 min-h-[140px] relative mt-2 flex items-end">
            <svg className="w-full h-[120px]" viewBox="0 0 400 40" preserveAspectRatio="none">
              {/* Reference Gridlines */}
              <line x1="0" y1="10" x2="400" y2="10" stroke="#1F2937" strokeWidth="0.5" strokeDasharray="3 3" />
              <line x1="0" y1="20" x2="400" y2="20" stroke="#1F2937" strokeWidth="0.5" strokeDasharray="3 3" />
              <line x1="0" y1="30" x2="400" y2="30" stroke="#1F2937" strokeWidth="0.5" strokeDasharray="3 3" />
              
              {/* Step path shadows */}
              <path 
                d={buildSvgPath()}
                fill="none" 
                stroke="#10B981" 
                strokeWidth="1.5" 
                className="opacity-75 transition-all duration-300"
              />
              
              {/* Floating dot indicators */}
              <circle 
                cx={400} 
                cy={uavStreamPoints[uavStreamPoints.length - 1]} 
                r={4} 
                fill="#10B981" 
                className="animate-ping"
              />
            </svg>

            <span className="absolute bottom-1 left-2 text-[8px] font-mono text-[#9CA3AF] opacity-50">
              UAV SENSOR STREAM CHANNEL_A2
            </span>
          </div>
        </div>

        {/* Graph 2: Battery Cell Power Matrix Grid */}
        <div className="col-span-12 lg:col-span-4 bg-[#161B26] border border-[#1F2937] p-4 flex flex-col rounded-sm">
          <div className="flex justify-between items-center mb-3">
            <span className="text-[10px] font-mono font-bold text-[#F59E0B] tracking-widest uppercase">
              POWER_CELL_TOPOLOGY MATRIX
            </span>
            <span className="text-xs font-mono font-bold text-[#F59E0B]">
              {selectedCell !== null ? `CELL_0${selectedCell + 1}_V: ${cellVoltages[selectedCell]}V` : 'GRID STATUS: NORMAL'}
            </span>
          </div>

          <div className="flex-1 grid grid-cols-8 gap-1.5 mt-2">
            {cellVoltages.map((volt, idx) => {
              const isSelected = selectedCell === idx;
              const isLowVoltage = volt < 3.8;
              let cellBg = 'bg-[#10B981]/10 border-[#10B981]/20'; // standard normal

              if (isLowVoltage) {
                cellBg = 'bg-[#F59E0B]/10 border-[#F59E0B]/20'; // yellow warning
              }
              if (isSelected) {
                cellBg = 'bg-[#10B981] border-[#10B981] scale-105 shadow'; // active selected
              }

              return (
                <div 
                  key={idx}
                  onClick={() => handleCellClick(idx)}
                  title={`Cell ${idx + 1}: ${volt}V`}
                  className={`${cellBg} h-7 rounded-sm border cursor-pointer hover:scale-105 transition-all text-[8px] font-mono flex items-center justify-center font-bold relative ${
                    isSelected ? 'text-black' : isLowVoltage ? 'text-[#F59E0B]' : 'text-[#10B981]'
                  }`}
                >
                  {isSelected ? `A${idx+1}` : idx + 1}
                </div>
              );
            })}
          </div>

          <div className="mt-3 flex justify-between text-[8px] font-mono text-[#9CA3AF] opacity-50">
            <span>CELL_001_A</span>
            <span>CELL_032_D [SOLAR MATRIX C]</span>
          </div>
        </div>

        {/* Graph 3: Satellite Channel Signal Strength Array */}
        <div className="col-span-12 lg:col-span-4 bg-[#161B26] border border-[#1F2937] p-4 flex flex-col rounded-sm">
          <div className="flex justify-between items-center mb-3">
            <span className="text-[10px] font-mono font-bold text-[#3B82F6] tracking-widest uppercase">
              SAT_LINK_ARRAY STATES
            </span>
            <div className="flex gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse"></span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse"></span>
              <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-pulse"></span>
            </div>
          </div>

          <div className="space-y-3 flex-1 flex flex-col justify-center">
            {links.map((link, idx) => (
              <div key={idx} className="flex flex-col gap-1.5">
                <div className="flex justify-between text-[11px] font-mono">
                  <span className="text-[#E5E7EB] font-bold">{link.name}</span>
                  <span className={`font-semibold ${
                    link.status === 'active' 
                      ? 'text-[#10B981]' 
                      : link.status === 'degraded' 
                      ? 'text-[#F59E0B]' 
                      : 'text-rose-400'
                  }`}>
                    {link.strength}% ({link.status.toUpperCase()})
                  </span>
                </div>
                <div className="w-full bg-[#0B0F19] h-1.5 rounded-full overflow-hidden border border-[#1F2937]">
                  <div 
                    className={`h-full transition-all duration-300 ${
                      link.status === 'active' 
                        ? 'bg-[#10B981]' 
                        : link.status === 'degraded' 
                        ? 'bg-[#F59E0B]' 
                        : 'bg-rose-500 animate-pulse'
                    }`}
                    style={{ width: `${link.strength}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </section>

      {/* Bottom Side-by-Side Scrolling Terminal Loggers */}
      <section className="grid grid-cols-12 gap-6 min-h-[300px] h-[350px]">
        
        {/* TIME-LLM Telemetry Processor Terminal */}
        <div className="col-span-12 md:col-span-6 bg-[#0B0F19] border border-[#1F2937] flex flex-col rounded-sm overflow-hidden animate-none">
          <div className="bg-[#161B26] px-4 py-2 border-b border-[#1F2937] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Terminal size={12} className="text-[#10B981]" />
              <span className="text-[10px] font-mono font-bold tracking-widest text-[#9CA3AF] uppercase">
                TIME-LLM_TRANSFORMER TELEMETRY
              </span>
            </div>
            <span className="text-[8px] font-mono text-[#9CA3AF]/75">LATENCY: 12ms</span>
          </div>

          <div className="flex-1 p-4 overflow-y-auto font-mono text-xs text-[#10B981]/90 leading-relaxed bg-[#0B0F19] space-y-1 custom-scrollbar">
            {timeLlmLogs.map((log, index) => (
              <div key={index} className="flex gap-2 hover:bg-[#10B981]/5 p-0.5 rounded transition-all">
                <ChevronRight size={12} className="text-[#9CA3AF] opacity-50 mt-0.5 shrink-0" />
                <span className="break-all whitespace-pre-wrap">{log}</span>
              </div>
            ))}
            <div ref={timeLlmEndRef}></div>
          </div>
        </div>

        {/* Lagrangian Constrained MARL Logs Terminal */}
        <div className="col-span-12 md:col-span-6 bg-[#0B0F19] border border-[#1F2937] flex flex-col rounded-sm overflow-hidden animate-none">
          <div className="bg-[#161B26] px-4 py-2 border-b border-[#1F2937] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Terminal size={12} className="text-[#F59E0B]" />
              <span className="text-[10px] font-mono font-bold tracking-widest text-[#9CA3AF] uppercase">
                MARL_ORCHESTRATOR [LAGRANGIAN]
              </span>
            </div>
            <span className="text-[8px] font-mono text-[#F59E0B]/75">SOLVER_STATE: ACTIVE</span>
          </div>

          <div className="flex-1 p-4 overflow-y-auto font-mono text-xs text-[#D1D5DB] leading-relaxed bg-[#0B0F19] space-y-1 custom-scrollbar">
            {marlLogs.map((log, index) => {
              let textClass = 'text-[#9CA3AF]';
              if (log.includes('CONSTRAINT_VIOLATION') || log.includes('ALERT')) {
                textClass = 'text-rose-400 font-bold bg-rose-500/10 border-l-2 border-rose-500 pl-1';
              } else if (log.includes('ACTION')) {
                textClass = 'text-[#F59E0B]';
              } else if (log.includes('LAGRANGIAN')) {
                textClass = 'text-[#3B82F6]';
              }
              
              return (
                <div key={index} className={`flex gap-2 hover:bg-[#1F2937]/50 p-0.5 rounded transition-all ${textClass}`}>
                  <ChevronRight size={12} className="text-[#9CA3AF] opacity-40 mt-0.5 shrink-0" />
                  <span className="break-all whitespace-pre-wrap">{log}</span>
                </div>
              );
            })}
            <div ref={marlEndRef}></div>
          </div>
        </div>

      </section>

      {/* Floating UI State Overlay controls in Bottom Right */}
      <div className="fixed bottom-6 right-6 flex flex-col gap-2 z-50">
        <div className="p-3 bg-[#161B26] border border-[#1F2937] shadow-xl rounded-sm flex flex-col gap-2 w-52 opacity-95">
          
          {/* Autopilot toggle */}
          <div className="flex items-center justify-between">
            <span className="font-mono text-[9px] text-[#9CA3AF]">AUTO_PILOT ENGAGED</span>
            <button 
              onClick={() => {
                setIsAutopilot(!isAutopilot);
                // Inject switch log
                setTimeLlmLogs(prev => [...prev, `[${new Date().toLocaleTimeString()}] USER SWITCHED autopilot toggle. State: ${!isAutopilot ? 'ON' : 'OFF'}`]);
              }}
              className={`w-9 h-5 rounded-full relative transition-all duration-200 focus:outline-none cursor-pointer ${
                isAutopilot ? 'bg-[#10B981]' : 'bg-[#1F2937]'
              }`}
            >
              <div className={`absolute w-3.5 h-3.5 rounded-full bg-white top-0.5 transition-all duration-200 ${
                isAutopilot ? 'left-5' : 'left-0.5'
              }`}></div>
            </button>
          </div>

          {/* Encryption toggle */}
          <div className="flex items-center justify-between">
            <span className="font-mono text-[9px] text-[#9CA3AF]">VPN ENCRYPTION</span>
            <button 
              onClick={() => {
                setIsEncrypted(!isEncrypted);
                setTimeLlmLogs(prev => [...prev, `[${new Date().toLocaleTimeString()}] VPN ENCRYPTION initialized. Status: ${!isEncrypted ? 'TUNNEL_SECURE' : 'BYPASSING'}`]);
              }}
              className={`w-9 h-5 rounded-full relative transition-all duration-200 focus:outline-none cursor-pointer ${
                isEncrypted ? 'bg-[#10B981]' : 'bg-[#1F2937]'
              }`}
            >
              <div className={`absolute w-3.5 h-3.5 rounded-full bg-white top-0.5 transition-all duration-200 ${
                isEncrypted ? 'left-5' : 'left-0.5'
              }`}></div>
            </button>
          </div>

        </div>
      </div>

    </div>
  );
}
