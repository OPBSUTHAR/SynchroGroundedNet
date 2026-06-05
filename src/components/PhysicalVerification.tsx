import React, { useState, useEffect } from 'react';
import { 
  Play, 
  HelpCircle, 
  CheckCircle2, 
  AlertOctagon, 
  RefreshCw, 
  Sliders, 
  Cpu, 
  ShieldAlert,
  ChevronRight
} from 'lucide-react';

export default function PhysicalVerification() {
  // Simulator configuration states
  const [selectedPreset, setSelectedPreset] = useState<'peak' | 'uav' | 'thermal'>('peak');
  const [simulationStatus, setSimulationStatus] = useState<'idle' | 'running_unsafe' | 'repairing' | 'resolved' | 'running_safe'>('idle');
  
  // Adaptive metrics
  const [entropy, setEntropy] = useState<number>(0.0042);
  const [solverLoad, setSolverLoad] = useState<number>(88.4);
  const [iteration, setIteration] = useState<number>(4921);
  const [feasibility, setFeasibility] = useState<'PENDING' | 'SAFE' | 'INFEASIBLE' | 'REPAIRED'>('PENDING');
  const [gapThreshold, setGapThreshold] = useState<string>('0.00%');
  
  // Custom interactive sliders for repair bar loop parameter states
  const [paramState, setParamState] = useState<number[]>([15, 80, 52, 92, 45, 96, 60, 48, 70, 95, 30, 64]);
  const [activeViolations, setActiveViolations] = useState<string[]>([]);

  // Simulation step timer hook
  useEffect(() => {
    // slight metric fluctuations
    const timer = setInterval(() => {
      setEntropy(prev => {
        const offset = (Math.random() - 0.5) * 0.0004;
        return parseFloat(Math.max(0.0010, Math.min(0.0090, prev + offset)).toFixed(4));
      });
      setSolverLoad(prev => {
        const offset = (Math.random() - 0.5) * 2;
        return parseFloat(Math.max(60, Math.min(99, prev + offset)).toFixed(1));
      });
    }, 3000);

    return () => clearInterval(timer);
  }, []);

  // Preset python code representations
  const presetCodes = {
    peak: `/* Compiling Natural Language to MILP */
01  model.addVars(nodes, name="flow")
02  # NLP Translation: "Minimize latency at peak load"
03  model.setObjective(
04      quicksum(latency[i,j] * flow[i,j]), GRB.MINIMIZE
05  )
06  # Boundary Constraint Extraction
07  for node in nodes:
08      model.addConstr(flow.sum(node, '*') <= capacity[node])
09  ... [Synthesizing Remaining 142 Constraints] ...
10  SOLVER_PREP: READY`,
    uav: `/* Compiling UAV Collision Avoidance to SDP */
01  model.addVars(uav_agents, name="velocity_bounds")
02  # NLP Translation: "Keep separate corridors in 3D grid"
03  model.setObjective(
04      quicksum(energy_cost[u] * velocity_bounds[u]), GRB.MINIMIZE
05  )
06  # Separation Safety Constraint Bounds
07  for u1 in uav_agents:
08      for u2 in uav_agents:
09          model.addConstr(distance(u1, u2) >= target_clearance)
10  SOLVER_PREP: COMPILED_SUCCESSFULL`,
    thermal: `/* Compiling Solar Battery Core Thermal Balance */
01  model.addVars(cells, name="cooling_power")
02  # NLP Translation: "Uniformly balance battery core load"
03  model.setObjective(
04      variance(cell_temperatures), GRB.MINIMIZE
05  )
06  # Limit Thermal Core Boundary Limits
07  for cell in cells:
08      model.addConstr(cell.temp + cell.cooling <= max_temp_limit)
09  ... [Synthesizing 32 cell grid bounds] ...
10  SOLVER_PREP: CALIBRATION_LOADED`
  };

  // Triggers simulation play scenarios
  const handleTriggerSimulation = (isSafe: boolean) => {
    if (simulationStatus !== 'idle' && simulationStatus !== 'resolved') return;

    if (isSafe) {
      setSimulationStatus('running_safe');
      setIteration(prev => prev + 1);
      setFeasibility('PENDING');
      setGapThreshold('0.12%');
      setActiveViolations([]);
      // Parameters stay green
      setParamState([35, 75, 45, 52, 65, 80, 50, 40, 55, 78, 42, 60]);

      setTimeout(() => {
        setSimulationStatus('resolved');
        setFeasibility('SAFE');
        setGapThreshold('0.00%');
      }, 1500);

    } else {
      // Trigger raw boundary violation!
      setSimulationStatus('running_unsafe');
      setIteration(prev => prev + 1);
      setFeasibility('INFEASIBLE');
      setGapThreshold('14.28%');
      
      // Flash parameters - push elements into alert thresholds
      setParamState([100, 100, 15, 99, 10, 99, 100, 100, 20, 99, 100, 20]);
      setActiveViolations(['CONSTRAINT_LIMIT_EXCEEDED: BUS_29B overload on 14MW capacity!', 'THERMAL_SPIKE_RED: Core Cell #13 temperature breach']);

      // After 2.5s trigger automatic parameter repair loop compilation
      setTimeout(() => {
        setSimulationStatus('repairing');
        setFeasibility('INFEASIBLE');
        
        // parameter starts correcting towards mid level
        setParamState([60, 40, 30, 45, 30, 50, 60, 40, 35, 55, 60, 30]);
        // Update variables λ=0.42 -> λ=0.88 logs
      }, 2500);

      // Finally, resolves back cleared entirely to green!
      setTimeout(() => {
        setSimulationStatus('resolved');
        setFeasibility('REPAIRED');
        setGapThreshold('0.00%');
        setParamState([15, 80, 52, 92, 45, 96, 60, 48, 70, 95, 30, 64]);
        setActiveViolations([]);
      }, 5500);
    }
  };

  // Reset simulator
  const handleResetSimulator = () => {
    setSimulationStatus('idle');
    setFeasibility('PENDING');
    setGapThreshold('0.00%');
    setActiveViolations([]);
    setParamState([15, 80, 52, 92, 45, 96, 60, 48, 70, 95, 30, 64]);
  };

  return (
    <div className="flex-1 flex flex-col p-6 space-y-6 overflow-y-auto custom-scrollbar h-full relative bg-[#0B0F19]">
      
      {/* Module Title HUD card header */}
      <div className="flex justify-between items-end bg-[#161B26] p-4 rounded-sm border border-[#1F2937]">
        <div>
          <span className="text-[10px] font-mono text-[#10B981] mb-1.5 block tracking-widest leading-none font-bold">
            MODULE 03 // DUAL-LOOP CONSTRAINT VERIFICATION
          </span>
          <h3 className="text-xl font-bold font-sans tracking-tight text-[#E5E7EB]">
            Physical Verification Engine
          </h3>
        </div>
        
        {/* Dynamic Entropy and solver stats */}
        <div className="flex gap-6 font-mono text-xs">
          <div className="flex flex-col items-end">
            <span className="text-[#9CA3AF]">SYSTEM_ENTROPY</span>
            <span className="text-[#F59E0B] font-bold tabular-nums">{entropy.toFixed(4)} λ</span>
          </div>
          <div className="flex flex-col items-end border-l border-[#1F2937] pl-4">
            <span className="text-[#9CA3AF]">SOLVER_CORE_LOAD</span>
            <span className="text-[#10B981] font-bold tabular-nums">{solverLoad.toFixed(1)}%</span>
          </div>
        </div>
      </div>

      {/* Interactive Command Playground Controls */}
      <section className="bg-[#161B26] border border-[#1F2937] p-4 rounded-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex flex-col gap-1.5 max-w-xl">
          <span className="text-[10px] font-mono text-[#F59E0B] uppercase tracking-wider font-bold">
            Interactive Verification Sandbox
          </span>
          <p className="text-xs text-[#9CA3AF] leading-relaxed">
            Test the deterministic Gurobi safety solver in our dual-loop setup. Synthesize a candidate constraint plan, or dispatch an unsafe over-parameterized signal to observe automatic adaptive auto-repair.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          {/* Choice A: Safe Signal */}
          <button
            onClick={() => handleTriggerSimulation(true)}
            disabled={simulationStatus !== 'idle' && simulationStatus !== 'resolved'}
            className="px-4 py-2 bg-[#10B981]/10 hover:bg-[#10B981]/20 border border-[#10B981]/30 text-[#10B981] rounded-sm font-mono text-[10px] font-bold tracking-wider uppercase transition-all disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
          >
            DISPATCH SAFE PLAN
          </button>

          {/* Choice B: Unsafe Signal */}
          <button
            onClick={() => handleTriggerSimulation(false)}
            disabled={simulationStatus !== 'idle' && simulationStatus !== 'resolved'}
            className="px-4 py-2 bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 text-rose-400 rounded-sm font-mono text-[10px] font-bold tracking-wider uppercase transition-all disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
          >
            DISPATCH UNSAFE OVERLOAD
          </button>
          
          {simulationStatus !== 'idle' && (
            <button
              onClick={handleResetSimulator}
              className="p-2 border border-[#1F2937] bg-[#161B26] hover:bg-[#1F2937] text-[#E5E7EB] rounded-sm transition cursor-pointer"
              title="Reset Simulator State"
            >
              <RefreshCw size={14} className={simulationStatus === 'resolved' ? '' : 'animate-spin'} />
            </button>
          )}
        </div>
      </section>

      {/* Split Terminal Optimizer Workspace */}
      <div className="flex-1 grid grid-cols-12 gap-6 min-h-[380px]">
        
        {/* Left Side: Python PYOMO optimization plans formulations */}
        <section className="col-span-12 lg:col-span-6 bg-[#161B26] border border-[#1F2937] flex flex-col rounded-sm overflow-hidden relative">
          
          {/* Header of code compiler view */}
          <div className="bg-[#161B26] px-4 py-2.5 border-b border-[#1F2937] flex justify-between items-center z-10">
            <div className="flex items-center gap-2">
              <Cpu size={14} className="text-[#10B981]" />
              <span className="text-[10px] font-mono tracking-widest text-[#9CA3AF] font-bold uppercase">
                LLM Candidate Formulation Engine
              </span>
            </div>
            
            {/* Presets dropdown */}
            <div className="flex items-center gap-2">
              <span className="text-[9px] font-mono text-[#9CA3AF] opacity-75">PRESET:</span>
              <select
                value={selectedPreset}
                onChange={(e) => setSelectedPreset(e.target.value as any)}
                className="bg-[#0B0F19] border border-[#1F2937] text-[10px] font-mono px-2 py-1 rounded-sm text-[#10B981] focus:outline-none cursor-pointer"
              >
                <option value="peak">Peak Load Min (M1)</option>
                <option value="uav">UAV Avoidance (M2)</option>
                <option value="thermal">Thermal Balancing (M3)</option>
              </select>
            </div>
          </div>

          {/* Code blocks area */}
          <div className="flex-1 bg-[#0B0F19] font-mono text-[11px] leading-relaxed p-4 h-full overflow-y-auto custom-scrollbar relative scanline">
            <pre className="text-emerald-400 select-all whitespace-pre-wrap">{presetCodes[selectedPreset]}</pre>
            
            {/* Active compiler indicator overlay */}
            <div className="absolute bottom-4 right-4 bg-[#161B26]/90 border border-[#10B981]/30 p-2.5 rounded-sm">
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-ping"></span>
                <span className="text-[9px] font-mono text-[#9CA3AF]">SOLVER_PREP: ENGAGED</span>
              </div>
            </div>
          </div>
        </section>

        {/* Right Side: Gurobi Real-time Solver telemetry outputs */}
        <section className="col-span-12 lg:col-span-6 bg-[#161B26] border border-[#1F2937] flex flex-col rounded-sm overflow-hidden">
          
          <div className="bg-[#161B26] px-4 py-2.5 border-b border-[#1F2937] flex justify-between items-center">
            <div className="flex items-center gap-2">
              <ShieldAlert size={14} className="text-[#F59E0B]" />
              <span className="text-[10px] font-mono tracking-widest text-[#9CA3AF] font-bold uppercase">
                Deterministic Gurobi Solver Verification
              </span>
            </div>
            <span className="text-[9px] font-mono text-[#9CA3AF] opacity-85">ENGINE: GUROBI 11.0.1</span>
          </div>

          <div className="flex-1 bg-[#0B0F19] relative flex flex-col p-4 overflow-hidden">
            
            {/* Live Solver stats values panels */}
            <div className="grid grid-cols-3 gap-2.5 mb-4 z-10">
              <div className="bg-[#161B26] border border-[#1F2937] p-2.5 rounded-sm">
                <p className="text-[8px] font-mono text-[#9CA3AF] uppercase">SOLVER_ITERATION</p>
                <p className="text-sm font-mono text-white font-bold tabular-nums">#{iteration}</p>
              </div>
              
              <div className="bg-[#161B26] border border-[#1F2937] p-2.5 rounded-sm">
                <p className="text-[8px] font-mono text-[#9CA3AF] uppercase">FEASIBILITY STATE</p>
                <p className={`text-sm font-mono font-bold ${
                  feasibility === 'SAFE' || feasibility === 'REPAIRED' 
                    ? 'text-[#10B981]' 
                    : feasibility === 'INFEASIBLE' 
                    ? 'text-rose-400 animate-pulse' 
                    : 'text-[#F59E0B]'
                }`}>
                  {feasibility}
                </p>
              </div>

              <div className="bg-[#161B26] border border-[#1F2937] p-2.5 rounded-sm">
                <p className="text-[8px] font-mono text-[#9CA3AF] uppercase">PLAN_GAP_THRESHOLD</p>
                <p className="text-sm font-mono text-[#E5E7EB] font-bold">{gapThreshold}</p>
              </div>
            </div>

            {/* Sweep scanning radar or glitch warning panels */}
            <div className="flex-1 border border-[#1F2937] relative rounded-sm bg-[#0B0F19] overflow-hidden flex flex-col justify-between p-4 bg-[radial-gradient(#1e293b_1px,transparent_1px)] bg-[size:16px_16px]">
              
              {/* Scanline line moving downward */}
              {simulationStatus !== 'idle' && (
                <div className="verification-scanline"></div>
              )}

              {/* HUD Logging lines */}
              <div className="flex-1 font-mono text-[9px] space-y-1.5 h-full overflow-y-auto mt-2 custom-scrollbar">
                <div className="text-zinc-500">gurobipy: Gurobi Optimizer version 11.0.1 build 789...</div>
                <div className="text-zinc-500">gurobipy: Read raw models from Pyomo token buffer...</div>
                
                {simulationStatus === 'idle' && (
                  <div className="text-[#ffb95f]">[STANDBY] Awaiting optimization candidate parameters...</div>
                )}

                {(simulationStatus === 'running_safe' || simulationStatus === 'resolved') && (
                  <>
                    <div className="text-[#10B981] font-bold">SOLVER: Processing 152 linear constraints...</div>
                    <div className="text-[#10B981]">SOLVER: Gap threshold matched target limits! Gap status = 0.00%.</div>
                    <div className="text-white bg-[#10B981]/15 p-1 rounded-sm font-bold border border-[#10B981]/25 flex items-center gap-1">
                      <CheckCircle2 size={10} /> SOLVER_STATUS: OPTIMAL. Plan approved for physical deployment.
                    </div>
                  </>
                )}

                {(simulationStatus === 'running_unsafe' || simulationStatus === 'repairing') && (
                  <>
                    <div className="text-rose-400 font-bold">SOLVER: Boundary restriction violation detected at BUS_29B line!</div>
                    <div className="text-[#F59E0B]">SOLVER: Force line capacity = 25.0MW (Exceeded limit threshold 14.0MW)</div>
                    <div className="text-rose-500 bg-rose-500/10 p-1 rounded-sm font-bold border border-rose-500/30 flex items-center gap-1 animate-pulse">
                      <AlertOctagon size={10} /> SOLVER_STATUS: INFEASIBLE. Safety interlock triggered!
                    </div>
                  </>
                )}

                {simulationStatus === 'repairing' && (
                  <>
                    <div className="text-[#3B82F6] font-bold mt-2 animate-pulse">REPAIR_LOOP: Sending bounds fault telemetry back to TIME-LLM...</div>
                    <div className="text-[#3B82F6]">REPAIR_LOOP: Performing adaptive adjustments over parameter matrices...</div>
                    <div className="text-[#F59E0B]">REPAIR_LOOP: Adjusting Lagrangian Multiplier dual variables: λ=0.42 to λ=0.88...</div>
                  </>
                )}

                {simulationStatus === 'resolved' && feasibility === 'REPAIRED' && (
                  <>
                    <div className="text-[#10B981] font-bold">REPAIR_LOOP: Formulation repaired successfully by local LLaMA-8B core!</div>
                    <div className="text-[#10B981] bg-[#10B981]/10 border border-[#10b981]/30 p-1 font-bold rounded-sm flex items-center gap-1">
                      <CheckCircle2 size={10} /> REPAIR APPROVED: All parameters are stable and within safety envelopes.
                    </div>
                  </>
                )}
              </div>

              {/* Active alerts display box if unsafe command is triggered */}
              {activeViolations.length > 0 && (
                <div className="border border-rose-500/40 bg-rose-500/10 p-2.5 rounded-sm">
                  <span className="text-[10px] font-mono font-bold text-rose-400 uppercase tracking-wider block mb-1">
                    ACTIVE BOUNDARY FAULT MATRIX
                  </span>
                  <div className="space-y-1 font-mono text-[9px] text-[#ffb4ab]">
                    {activeViolations.map((v, i) => (
                      <div key={i} className="flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-rose-400"></span>
                        <span>{v}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

            </div>
          </div>
        </section>
      </div>

      {/* Footer Area: Iterative Parameter Repair Loop Visual Tracker */}
      <footer className="bg-[#161B26] border border-[#1F2937] rounded-sm p-4 flex flex-col relative overflow-hidden">
        
        {/* Title area */}
        <div className="flex justify-between items-center mb-3">
          <div className="flex items-center gap-2">
            <Sliders className="text-[#10B981]" size={14} />
            <span className="text-[10px] font-mono font-bold tracking-widest text-[#E5E7EB] uppercase">
              Iterative Parameter Repair Loop [Telemetry state]
            </span>
          </div>

          <div className="flex gap-4 font-mono text-[9px] text-[#9CA3AF]">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-1.5 bg-[#10B981] rounded-sm"></span>
              <span>CLEARED</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-1.5 bg-[#F59E0B] rounded-sm"></span>
              <span>REPAIR_NEEDED</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-1.5 bg-rose-500 rounded-sm"></span>
              <span>VIOLATION</span>
            </div>
          </div>
        </div>

        {/* Dynamic bar charts represents parameters */}
        <div className="flex-1 grid grid-cols-12 gap-1.5 h-16 items-end mt-2">
          {paramState.map((val, idx) => {
            
            // Assign color according to height representation
            let barBg = 'bg-[#10b981]/20 border-[#10b981]/50'; // normal green
            if (val >= 98 || simulationStatus === 'running_unsafe') {
              barBg = 'bg-rose-500/35 border-rose-500 animate-pulse'; // red crash
            } else if (val >= 90 || simulationStatus === 'repairing') {
              barBg = 'bg-[#ffb95f]/30 border-[#ffb95f] animate-pulse'; // yellow repair
            } else if (simulationStatus === 'running_safe') {
              barBg = 'bg-[#4edea3]/40 border-[#4edea3]';
            }

            return (
              <div 
                key={idx} 
                className="flex flex-col gap-1 items-center h-full justify-end group relative"
              >
                {/* Visual Height filler bar */}
                <div 
                  className={`w-full border-t-2 rounded-t-sm transition-all duration-300 ${barBg}`}
                  style={{ height: `${val}%` }}
                ></div>
                
                <span className="text-[7.5px] font-mono text-[#bbcabf] opacity-40">
                  P{idx < 9 ? `0${idx+1}` : idx+1}
                </span>
                
                {/* Hover label info bubble */}
                <div className="absolute bottom-12 bg-black text-white px-1.5 py-0.5 rounded text-[8px] font-mono opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none border border-slate-700">
                  VAL: {val}%
                </div>
              </div>
            );
          })}
        </div>

        {/* Continuous linear feedback progress line at bottom */}
        <div className="absolute bottom-0 left-0 w-full h-[3px] bg-[#0B0F19]">
          <div className={`h-full bg-[#10B981] transition-all origin-left ${
            simulationStatus === 'running_unsafe' 
              ? 'w-full bg-rose-500 animate-pulse scale-x-100' 
              : simulationStatus === 'repairing' 
              ? 'w-3/4 bg-[#F59E0B]' 
              : 'w-1/3'
          }`}></div>
        </div>

      </footer>

      {/* Floating System Specs signature */}
      <div className="text-[9px] font-mono text-[#9CA3AF] bg-[#161B26] border border-[#1F2937] py-1 px-3 rounded-sm w-72">
        VER: 0x442 | LAT: 1.2ms | KERN: 5.4.1-rc1-STABLE
      </div>

    </div>
  );
}
