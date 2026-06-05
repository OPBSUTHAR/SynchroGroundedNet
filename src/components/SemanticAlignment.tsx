import React, { useState } from 'react';
import { 
  Plus, 
  Link2, 
  ZoomIn, 
  ZoomOut, 
  RefreshCw, 
  Database,
  Play,
  Check,
  AlertTriangle,
  Info,
  Layers,
  Sparkles
} from 'lucide-react';
import { KGNode, SemanticMatch } from '../types';

interface SemanticAlignmentProps {
  searchText: string;
  initialNodes: KGNode[];
  initialMatches: SemanticMatch[];
}

export default function SemanticAlignment({ 
  searchText, 
  initialNodes, 
  initialMatches 
}: SemanticAlignmentProps) {
  // Local state for dynamic Neo4j nodes list
  const [nodes, setNodes] = useState<KGNode[]>(initialNodes);
  const [matches, setMatches] = useState<SemanticMatch[]>(initialMatches);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>('BUS_29B');
  const [zoomScale, setZoomScale] = useState<number>(1);
  const [cypherQuery, setCypherQuery] = useState<string>('MATCH (n) RETURN n LIMIT 100');
  const [queryLogs, setQueryLogs] = useState<string[]>([
    'db.cypher.runner: MATCH (n) completed successfully (4 results in 4ms)'
  ]);

  // Form states to Map New Entity
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [newLabel, setNewLabel] = useState<string>('');
  const [newDomain, setNewDomain] = useState<'SPACE_ASSET' | 'POWER_GRID' | 'COMM_INFRA'>('COMM_INFRA');
  const [newLatency, setNewLatency] = useState<number>(1.5);
  const [newUptime, setNewUptime] = useState<number>(99.8);
  const [newMetadata, setNewMetadata] = useState<string>("{ zone: 'GEO-ORBIT-2', protocol: 'ECC-16' }");

  // Custom NLP command form
  const [customCommand, setCustomCommand] = useState<string>('');
  const [customCommandConfidence, setCustomCommandConfidence] = useState<string>('95.4%');

  // SVG dimensions for the node graph matching screenshot coordinates
  // Nodes mapping matching coordinate constraints:
  // SAT_CORE_01: (200, 200)
  // SAT_LINK_UP: (400, 150)
  // BUS_29A: (300, 400)
  // BUS_31C: (500, 400)
  // BUS_29B [ALERT]: (400, 300)
  
  // Handlers for zooming
  const handleZoomIn = () => setZoomScale(Math.min(1.5, zoomScale + 0.1));
  const handleZoomOut = () => setZoomScale(Math.max(0.6, zoomScale - 0.1));
  const handleZoomReset = () => setZoomScale(1);

  // Filter nodes according to search text
  const filteredNodes = nodes.filter(node => 
    node.label.toLowerCase().includes(searchText.toLowerCase()) ||
    node.id.toLowerCase().includes(searchText.toLowerCase()) ||
    node.domain.toLowerCase().includes(searchText.toLowerCase())
  );

  // Click handler for node selection
  const handleNodeClick = (nodeId: string) => {
    setSelectedNodeId(nodeId);
  };

  // Run Custom Cypher Query Simulation
  const handleRunQuery = () => {
    const timestamp = new Date().toISOString().split('T')[1].slice(0, 8);
    let logMsg = '';
    
    if (cypherQuery.toUpperCase().includes('LIMIT')) {
      const match = cypherQuery.match(/LIMIT\s+(\d+)/i);
      const limit = match ? match[1] : '100';
      logMsg = `[${timestamp}] CYPHER OK: Loaded ${limit} nodes and ${Math.floor(Number(limit) * 1.5)} relationships.`;
    } else if (cypherQuery.toUpperCase().includes('MATCH')) {
      logMsg = `[${timestamp}] CYPHER OK: Executed graph traversal. Identified ${filteredNodes.length} core clusters.`;
    } else {
      logMsg = `[${timestamp}] CYPHER ERROR: Syntax validation failed for command "${cypherQuery.slice(0, 20)}..."`;
    }

    setQueryLogs(prev => [logMsg, ...prev]);
  };

  // Maps a new entity into state
  const handleAddNewEntity = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLabel) return;

    // Generate coordinates on pentagram or circular geometry
    const angle = (nodes.length * 2 * Math.PI) / 8; // spiral outwards
    const generatedX = Math.round(400 + 180 * Math.cos(angle));
    const generatedY = Math.round(300 + 150 * Math.sin(angle));

    const newId = newLabel.trim().toUpperCase().replace(/\s+/g, '_');
    const newRecord: KGNode = {
      id: newId,
      neo4jId: `#490${nodes.length + 212}`,
      label: newLabel,
      domain: newDomain,
      latency_ms: newLatency,
      uptime_rel: newUptime,
      cross_align_id: `CI_AL_${900 + nodes.length}`,
      metadata: newMetadata,
      x: generatedX,
      y: generatedY
    };

    setNodes((prev) => [...prev, newRecord]);
    
    // Auto query logs update
    setQueryLogs(prev => [
      `[${new Date().toLocaleTimeString()}] INJECT: Created node ${newId} with label "${newLabel}" into Neo4j active memory stack.`,
      ...prev
    ]);

    // reset fields
    setNewLabel('');
    setNewLatency(1.1);
    setNewUptime(99.9);
    setNewMetadata("{ zone: 'PACIFIC-LINK-1', load: '1.2MW' }");
    setIsModalOpen(false);
    setSelectedNodeId(newId);
  };

  // Add customized NLP mapped string
  const handleAddNLPCommand = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customCommand) return;

    const matchedEntities = ['SAT_CORE_01', 'BUS_29B', 'BUS_31C', 'GND_ST_ALFA', 'MESH_SYNC_SVR'];
    const randomEntity = selectedNodeId || matchedEntities[Math.floor(Math.random() * matchedEntities.length)];

    const newMatch: SemanticMatch = {
      rawString: customCommand,
      mappedEntityId: randomEntity,
      confidence: parseFloat((85 + Math.random() * 14).toFixed(1))
    };

    setMatches(prev => [newMatch, ...prev]);
    setCustomCommand('');
    
    setQueryLogs(prev => [
      `[${new Date().toLocaleTimeString()}] TIME-LLM: Vector mapped command: "${customCommand.slice(0, 30)}..." to node [${randomEntity}]`,
      ...prev
    ]);
  };

  const selectedNode = nodes.find(node => node.id === selectedNodeId);

  return (
    <div className="flex-1 flex flex-col p-6 space-y-6 overflow-y-auto custom-scrollbar h-full relative">
      
      {/* Top Section: Split Workspace Mapping Panel */}
      <div className="grid grid-cols-12 gap-6 min-h-[500px]">
        
        {/* Left 8 Columns: Dynamic SVG Node Visualizer Area */}
        <div className="col-span-8 bg-[#161B26] border border-[#1F2937] flex flex-col relative overflow-hidden rounded group">
          
          {/* Legend and Overlay Toolbar */}
          <div className="absolute top-4 left-4 z-10 bg-[#0B0F19]/95 backdrop-blur p-4 border border-[#1F2937] rounded-sm">
            <p className="text-[10px] font-mono font-bold tracking-widest text-[#10B981] mb-2 uppercase">
              GRAPH VISUALIZER [CI-KG]
            </p>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#10B981]"></span>
                <span className="text-[10px] font-mono uppercase text-[#9CA3AF]">Satellite</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]"></span>
                <span className="text-[10px] font-mono uppercase text-[#9CA3AF]">Power Grid</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#3B82F6]"></span>
                <span className="text-[10px] font-mono uppercase text-[#9CA3AF]">Comm Infra</span>
              </div>
            </div>
          </div>

          {/* SVG Map Canvas with Zoom & Interactive Nodes */}
          <div className="flex-1 min-h-[400px] flex items-center justify-center relative graph-grid select-none overflow-hidden">
            <svg 
              className="transition-transform duration-300"
              style={{ transform: `scale(${zoomScale})` }}
              width="100%" 
              height="100%" 
              viewBox="0 0 800 500"
            >
              <defs>
                <filter id="neon-glow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="4" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Graphic Connector Lines (Simulated Grid Linkages) */}
              <g stroke="#2c3e50" strokeWidth="1">
                {/* Fixed structure links matching physical layout */}
                <line x1="200" y1="200" x2="400" y2="150" stroke="#334155" strokeWidth="1.5" />
                <line x1="400" y1="150" x2="600" y2="200" stroke="#334155" strokeWidth="1.5" />
                <line x1="200" y1="200" x2="300" y2="400" stroke="#334155" strokeWidth="1.5" />
                <line x1="300" y1="400" x2="500" y2="400" stroke="#334155" strokeWidth="1.5" />
                <line x1="500" y1="400" x2="600" y2="200" stroke="#334155" strokeWidth="1.5" />
                
                {/* Animated critical connection to the ALERT Bus 29B */}
                <line 
                  x1="400" 
                  y1="150" 
                  x2="400" 
                  y2="280" 
                  stroke="#10B981" 
                  strokeDasharray="4 4" 
                  strokeWidth="1.5" 
                  className="animate-pulse"
                />
                
                {/* Secondary cross links */}
                <line x1="200" y1="200" x2="400" y2="280" stroke="#1e293b" strokeDasharray="2 2" strokeWidth="1" />
                <line x1="600" y1="200" x2="400" y2="280" stroke="#1e293b" strokeDasharray="2 2" strokeWidth="1" />
              </g>

              {/* Interactive Node Renderings */}
              {nodes.map((node) => {
                const isSelected = selectedNodeId === node.id;
                const isAlertNode = node.alert || node.id === 'BUS_29B';
                
                let fill = '#10B981'; // default green
                if (node.domain === 'POWER_GRID') fill = '#F59E0B'; // amber/orange
                if (node.domain === 'COMM_INFRA') fill = '#3B82F6'; // blue
                
                const isCircle = node.domain === 'SPACE_ASSET';
                
                return (
                  <g 
                    key={node.id} 
                    transform={`translate(${node.x}, ${node.y})`}
                    className="cursor-pointer select-none"
                    onClick={() => handleNodeClick(node.id)}
                  >
                    {/* Pulsing Backlight for Selected or Alerting Nodes */}
                    {(isSelected || isAlertNode) && (
                      <circle 
                        r={isSelected ? 18 : 14} 
                        fill={isAlertNode ? '#ffb4ab' : fill} 
                        opacity={isAlertNode ? 0.25 : 0.15 * (1 + Math.sin(Date.now() / 200))} 
                        className={isAlertNode ? 'animate-pulse' : ''}
                      />
                    )}

                    {/* Node Glyphs (Circle for Satellite, Squares for Ground grids) */}
                    {isCircle ? (
                      <circle 
                        r={isSelected ? 9 : 7} 
                        fill={fill} 
                        stroke={isSelected ? '#ffffff' : 'none'} 
                        strokeWidth={isSelected ? 2 : 0}
                        filter={isSelected ? 'url(#neon-glow)' : ''}
                      />
                    ) : (
                      <rect 
                        x={isSelected ? -8 : -6} 
                        y={isSelected ? -8 : -6} 
                        width={isSelected ? 16 : 12} 
                        height={isSelected ? 16 : 12} 
                        fill={fill} 
                        stroke={isSelected ? '#ffffff' : 'none'} 
                        strokeWidth={isSelected ? 2 : 0}
                        className={isAlertNode ? 'animate-pulse' : ''}
                        filter={isSelected ? 'url(#neon-glow)' : ''}
                      />
                    )}

                    {/* Text Label Overlay */}
                    <text
                      y={isCircle ? -16 : -14}
                      textAnchor="middle"
                      fill={isAlertNode ? '#ffb4ab' : isSelected ? '#ffffff' : '#D1D5DB'}
                      fontSize="9"
                      fontFamily="JetBrains Mono"
                      fontWeight={isSelected ? 'bold' : 'normal'}
                      className="drop-shadow bg-black/50"
                    >
                      {node.label} {isAlertNode ? '[ALERT]' : ''}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Map Controls */}
          <div className="absolute bottom-4 right-4 flex gap-1.5 z-10">
            <button 
              onClick={handleZoomIn}
              title="Zoom In"
              className="p-2 rounded-sm bg-[#0B0F19] border border-[#1F2937] text-[#9CA3AF] hover:text-[#10B981] hover:bg-[#161B26]"
            >
              <ZoomIn size={14} />
            </button>
            <button 
              onClick={handleZoomOut}
              title="Zoom Out"
              className="p-2 rounded-sm bg-[#0B0F19] border border-[#1F2937] text-[#9CA3AF] hover:text-[#F59E0B] hover:bg-[#161B26]"
            >
              <ZoomOut size={14} />
            </button>
            <button 
              onClick={handleZoomReset}
              title="Recenter and Fit"
              className="p-2 rounded-sm bg-[#0B0F19] border border-[#1F2937] text-[#9CA3AF] hover:text-[#10B981] hover:bg-[#161B26]"
            >
              <RefreshCw size={14} />
            </button>
          </div>

          {/* Selected Node Details HUD overlay panel */}
          {selectedNode && (
            <div className="absolute bottom-4 left-4 z-10 bg-[#0B0F19]/95 border border-[#1F2937] p-4 rounded-sm w-72 max-w-sm">
              <div className="flex justify-between items-start mb-2">
                <span className="text-[10px] font-mono bg-[#161B26] text-[#10B981] px-2 py-0.5 border border-[#1F2937] uppercase">
                  {selectedNode.neo4jId}
                </span>
                <span className={`text-[9px] font-mono px-1.5 py-0.5 rounded uppercase ${
                  selectedNode.id === 'BUS_29B' ? 'bg-[#ef4444]/20 text-[#ffb4ab]' : 'bg-[#10b981]/20 text-[#10B981]'
                }`}>
                  {selectedNode.domain}
                </span>
              </div>
              <h4 className="text-sm font-bold font-mono text-[#E5E7EB] mb-1">{selectedNode.label}</h4>
              <div className="mt-2 text-[11px] font-mono space-y-1 text-[#9CA3AF]">
                <div className="flex justify-between">
                  <span>Latency Score:</span>
                  <span className="font-bold text-white">{selectedNode.latency_ms} ms</span>
                </div>
                <div className="flex justify-between">
                  <span>Uptime Reliability:</span>
                  <span className="font-bold text-white">{selectedNode.uptime_rel}%</span>
                </div>
                <div className="flex justify-between">
                  <span>Telemetry Sync:</span>
                  <span className="text-[#10B981] font-bold">{selectedNode.cross_align_id}</span>
                </div>
                <div className="pt-2 text-[10px] text-zinc-400 break-all leading-relaxed whitespace-pre-line">
                  {selectedNode.metadata}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right 4 Columns: Semantic NLP Matcher Sidebar */}
        <div className="col-span-4 bg-[#161B26] border border-[#1F2937] flex flex-col rounded">
          <div className="p-4 border-b border-[#1F2937]">
            <h3 className="text-xs font-mono font-bold tracking-wider text-[#F59E0B]">
              SEMANTIC TAG MATCHING
            </h3>
            <p className="text-[11px] text-[#9CA3AF] opacity-80">Real-time NLP to Entity Mapping</p>
          </div>

          {/* List of custom semantic matches */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 max-h-[380px] custom-scrollbar">
            {matches.map((match, idx) => {
              const isTargetSelected = selectedNodeId === match.mappedEntityId;
              const opacityClass = idx === 0 ? 'opacity-100' : idx === 1 ? 'opacity-85' : 'opacity-60';
              
              return (
                <div 
                  key={idx}
                  onClick={() => setSelectedNodeId(match.mappedEntityId)}
                  className={`bg-[#0B0F19] border p-3 rounded-sm hover:border-[#10B981]/50 transition-all cursor-pointer ${opacityClass} ${
                    isTargetSelected ? 'border-[#10B981] bg-[#10b981]/5 shadow-sm' : 'border-[#1F2937]'
                  }`}
                >
                  <div className="flex justify-between items-start mb-1.5">
                    <span className="text-[8px] font-mono tracking-widest text-[#6B7280] uppercase">
                      RAW INPUT STRING
                    </span>
                    <span className={`text-[10px] font-mono font-bold ${
                      match.confidence > 90 ? 'text-[#10B981]' : 'text-[#F59E0B]'
                    }`}>
                      {match.confidence}% CONFIDENCE
                    </span>
                  </div>
                  <p className="text-xs italic text-[#D1D5DB] mb-2 leading-relaxed">
                    "{match.rawString}"
                  </p>
                  <div className="flex items-center gap-1.5 text-[#10B981]">
                    <Link2 size={12} />
                    <span className="text-[11px] font-mono tracking-tight font-bold">
                      {match.mappedEntityId}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottom Custom Query NLP Formulation Area */}
          <div className="p-4 border-t border-[#1F2937] bg-[#0B0F19]/50">
            <h4 className="text-[10px] font-mono font-bold text-[#10B981] uppercase tracking-wider mb-2 flex items-center gap-1">
              <Sparkles size={11} /> Validate NLP Command Input
            </h4>
            <form onSubmit={handleAddNLPCommand} className="flex flex-col gap-2">
              <input 
                type="text"
                value={customCommand}
                onChange={(e) => setCustomCommand(e.target.value)}
                placeholder="Reroute satellite backup matrices..."
                className="bg-[#0B0F19] border border-[#1F2937] px-3 py-1.5 rounded-sm text-xs text-[#E5E7EB] placeholder-[#6B7280] focus:outline-none focus:border-[#10B981] w-full"
              />
              <div className="flex justify-between items-center gap-2">
                <select 
                  value={customCommandConfidence} 
                  onChange={(e) => setCustomCommandConfidence(e.target.value)}
                  className="bg-[#0B0F19] border border-[#1F2937] text-[10px] font-mono rounded-sm px-1.5 py-1 text-[#10B981] focus:outline-none"
                >
                  <option value="98.7% Confidence">Highest Purity (98.7%)</option>
                  <option value="94.2% Confidence">High Level (94.2%)</option>
                  <option value="82.1% Confidence">Moderate (82.1%)</option>
                </select>
                <button
                  type="submit"
                  disabled={!customCommand}
                  className="px-3 py-1.5 bg-[#10B981] hover:bg-[#10B981]/90 text-black rounded-sm text-[10px] font-mono font-bold disabled:opacity-40 disabled:cursor-not-allowed transition-all uppercase cursor-pointer"
                >
                  Synthesize Map
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Bottom Section: Searchable and Live Neo4j Table and Cypher Prompt */}
      <section className="bg-[#161B26] border border-[#1F2937] rounded-sm flex flex-col overflow-hidden shadow">
        
        {/* Table Interface Header */}
        <div className="px-6 py-3 flex items-center justify-between border-b border-[#1F2937] bg-[#161B26]">
          <div className="flex items-center gap-3">
            <Database className="text-[#10B981]" size={16} />
            <h4 className="text-xs font-mono font-bold tracking-widest text-[#E5E7EB]">
              NEO4J CO-INFRASTRUCTURE KNOWLEDGE GRAPH
            </h4>
          </div>
          
          {/* Cyber query input area */}
          <div className="flex items-center gap-3 w-1/2 justify-end">
            <span className="text-[10px] font-mono text-[#9CA3AF] opacity-80 hidden md:inline">
              CYPHER PRESET:
            </span>
            <input 
              type="text"
              value={cypherQuery}
              onChange={(e) => setCypherQuery(e.target.value)}
              className="bg-[#0B0F19] border border-[#1F2937] text-xs text-[#10B981] font-mono px-3 py-1 rounded w-64 focus:outline-none focus:border-[#10B981]"
            />
            <button 
              onClick={handleRunQuery}
              className="bg-[#1F2937] border border-[#1F2937] text-white px-3 py-1 rounded font-mono text-[10px] uppercase font-bold hover:bg-[#1F2937]/80 active:scale-95 transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <Play className="fill-white" size={10} /> RUN QUERY
            </button>
          </div>
        </div>

        {/* Database table view */}
        <div className="overflow-x-auto max-h-[220px] custom-scrollbar bg-[#0B0F19]">
          <table className="w-full text-left border-collapse min-w-[1000px]">
            <thead className="bg-[#161B26] sticky top-0 z-10">
              <tr className="font-mono text-[10px] tracking-wider text-[#9CA3AF] uppercase border-b border-[#1F2937]">
                <th className="px-5 py-3 border-r border-[#1F2937]/50 w-24">ID (NEO4J)</th>
                <th className="px-5 py-3 border-r border-[#1F2937]/50 w-40">LABEL</th>
                <th className="px-5 py-3 border-r border-[#1F2937]/50 w-44">DOMAIN</th>
                <th className="px-5 py-3 border-r border-[#1F2937]/50 w-32 text-right">LATENCY_MS</th>
                <th className="px-5 py-3 border-r border-[#1F2937]/50 w-32 text-right">UPTIME_REL</th>
                <th className="px-5 py-3 border-r border-[#1F2937]/50 w-40">CROSS_ALIGN_ID</th>
                <th className="px-5 py-3">METADATA</th>
              </tr>
            </thead>
            <tbody className="font-mono text-[11px] divide-y divide-[#1F2937]/50">
              {filteredNodes.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-5 py-10 text-center text-[#9CA3AF] opacity-60">
                    No matching entities found in Neo4j database shards.
                  </td>
                </tr>
              ) : (
                filteredNodes.map((node) => {
                  const isNodeSelected = selectedNodeId === node.id;
                  return (
                    <tr 
                      key={node.id}
                      onClick={() => setSelectedNodeId(node.id)}
                      className={`cursor-pointer transition-colors ${
                        isNodeSelected 
                          ? 'bg-[#10b981]/15 text-[#10B981] font-semibold' 
                          : 'hover:bg-[#10B981]/5 text-[#9CA3AF] hover:text-white'
                      }`}
                    >
                      <td className="px-5 py-2.5 border-r border-[#1F2937]/50 text-[#10B981] font-bold">
                        {node.neo4jId}
                      </td>
                      <td className="px-5 py-2.5 border-r border-[#1F2937]/50 font-bold text-[#E5E7EB]">
                        {node.label}
                      </td>
                      <td className="px-5 py-2.5 border-r border-[#1F2937]/50">
                        <span className={`px-1.5 py-0.5 rounded-sm text-[10px] ${
                          node.domain === 'SPACE_ASSET' 
                            ? 'bg-[#10b981]/15 text-[#10B981]' 
                            : node.domain === 'POWER_GRID' 
                            ? 'bg-[#F59E0B]/15 text-[#F59E0B]' 
                            : 'bg-[#3B82F6]/15 text-[#3B82F6]'
                        }`}>
                          {node.domain}
                        </span>
                      </td>
                      <td className="px-5 py-2.5 border-r border-[#1F2937]/50 text-right font-medium">
                        {node.latency_ms.toFixed(2)}
                      </td>
                      <td className={`px-5 py-2.5 border-r border-[#1F2937]/50 text-right font-bold ${
                        node.uptime_rel < 90 ? 'text-rose-400' : 'text-[#10B981]'
                      }`}>
                        {node.uptime_rel.toFixed(3)}%
                      </td>
                      <td className="px-5 py-2.5 border-r border-[#1F2937]/50 font-medium whitespace-nowrap">
                        {node.cross_align_id}
                      </td>
                      <td className="px-5 py-2.5 text-[#9CA3AF] opacity-85 truncate max-w-xs">
                        {node.metadata}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Query Logs and Console Outputs in footer */}
        <div className="bg-[#0B0F19] border-t border-[#1F2937] p-2.5 flex flex-col md:flex-row justify-between items-start md:items-center gap-2 font-mono text-[10px]">
          <div className="flex flex-wrap items-center gap-4">
            <span className="text-[#10B981] flex items-center gap-1 font-bold">
              <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse"></span>
              DB: NEO4J_CLUSTER SECURE
            </span>
            <span className="text-zinc-500">|</span>
            <span className="text-[#9CA3AF] opacity-70">SHARDS: 04/04</span>
            <span className="text-zinc-500">|</span>
            <span className="text-[#9CA3AF] opacity-70">MUTATION TIMEOVERHEAD: ~4ms</span>
          </div>
          <div className="text-[#9CA3AF] opacity-85 italic flex items-center gap-3">
            <span className="text-zinc-400 bg-zinc-900 border border-zinc-800 rounded px-1.5 py-0.5 truncate max-w-[400px]">
              Console: {queryLogs[0] || 'Active session initialized.'}
            </span>
            <span>LAST_TICK: {new Date().toISOString().replace('T', ' ').slice(0, 19)} UTC</span>
          </div>
        </div>

      </section>

      {/* Map New Entity Form Modal button */}
      <button 
        onClick={() => setIsModalOpen(true)}
        className="fixed bottom-6 right-6 bg-[#F59E0B] text-black hover:bg-[#F59E0B]/90 px-6 py-3 rounded-full flex items-center gap-2 shadow-xl hover:scale-105 active:scale-95 transition-all z-40 font-mono text-xs font-bold tracking-widest uppercase cursor-pointer"
      >
        <Plus size={16} strokeWidth={3} />
        <span>MAP NEW ENTITY</span>
      </button>

      {/* Map Entity Popup Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-[#161B26] border border-[#1F2937] p-6 max-w-md w-full shadow-2xl rounded text-[#D1D5DB] relative">
            <div className="flex justify-between items-center mb-4 border-b border-[#1F2937]/50 pb-3">
              <h3 className="text-base font-bold font-mono tracking-wider text-[#F59E0B] flex items-center gap-2">
                <Database size={18} /> Ingest Cyber-Entity
              </h3>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="text-zinc-400 hover:text-white transition-colors font-mono text-sm px-1.5 hover:bg-[#1F2937] rounded-sm cursor-pointer"
              >
                [X]
              </button>
            </div>

            <form onSubmit={handleAddNewEntity} className="space-y-4">
              <div>
                <label className="block text-[10px] font-mono uppercase tracking-wider text-[#9CA3AF] mb-1.5">
                  Entity Label (Unique)
                </label>
                <input 
                  type="text" 
                  required
                  value={newLabel}
                  onChange={(e) => setNewLabel(e.target.value)}
                  placeholder="e.g. UAV_LINK_EAST"
                  className="w-full bg-[#0B0F19] border border-[#1F2937] text-sm text-white px-3 py-2 rounded-sm focus:outline-none focus:border-[#10B981]"
                />
              </div>

              <div>
                <label className="block text-[10px] font-mono uppercase tracking-wider text-[#9CA3AF] mb-1.5">
                  Domain Sector Class
                </label>
                <select
                  value={newDomain}
                  onChange={(e) => setNewDomain(e.target.value as any)}
                  className="w-full bg-[#0B0F19] border border-[#1F2937] text-sm text-white px-3 py-2 rounded-sm focus:outline-none focus:border-[#10B981]"
                >
                  <option value="SPACE_ASSET">SPACE ASSET (Satellite/Orbital)</option>
                  <option value="POWER_GRID">POWER GRID (Electrical Transmission)</option>
                  <option value="COMM_INFRA">COMM INFRA (Autonomous/Linkages)</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-mono uppercase tracking-wider text-[#9CA3AF] mb-1.5">
                    Latency Score (ms)
                  </label>
                  <input 
                    type="number" 
                    step="0.01"
                    required
                    value={newLatency}
                    onChange={(e) => setNewLatency(parseFloat(e.target.value))}
                    className="w-full bg-[#0B0F19] border border-[#1F2937] text-sm text-white px-3 py-2 rounded-sm focus:outline-none focus:border-[#10B981]"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-mono uppercase tracking-wider text-[#9CA3AF] mb-1.5">
                    Uptime Reliability (%)
                  </label>
                  <input 
                    type="number" 
                    step="0.001"
                    required
                    value={newUptime}
                    onChange={(e) => setNewUptime(parseFloat(e.target.value))}
                    className="w-full bg-[#0B0F19] border border-[#1F2937] text-sm text-white px-3 py-2 rounded-sm focus:outline-none focus:border-[#10B981]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-mono uppercase tracking-wider text-[#9CA3AF] mb-1.5">
                  Custom JSON Metadata Attributes
                </label>
                <textarea 
                  rows={3}
                  value={newMetadata}
                  onChange={(e) => setNewMetadata(e.target.value)}
                  className="w-full bg-[#0B0F19] border border-[#1F2937] text-xs text-[#D1D5DB] font-mono p-2 rounded-sm focus:outline-none focus:border-[#10B981] h-20"
                />
              </div>

              <div className="pt-2 flex gap-3 justify-end">
                <button 
                  type="button" 
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 bg-[#1F2937] text-[#9CA3AF] rounded-sm text-xs font-mono font-bold hover:bg-[#1F2937]/90 active:scale-95 transition-all text-center cursor-pointer"
                >
                  ABORT
                </button>
                <button 
                  type="submit" 
                  className="px-5 py-2 bg-[#10B981] hover:bg-[#10b981]/90 text-black rounded-sm text-xs font-mono font-bold active:scale-95 transition-all cursor-pointer"
                >
                  COMPILE &amp; SYNC
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
