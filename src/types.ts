/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type DomainType = 'SPACE_ASSET' | 'POWER_GRID' | 'COMM_INFRA';

export interface KGNode {
  id: string; // e.g. "SAT_CORE_01" or "BUS_29B"
  neo4jId: string; // e.g. "#490212"
  label: string;
  domain: DomainType;
  latency_ms: number;
  uptime_rel: number;
  cross_align_id: string;
  metadata: string;
  x: number;
  y: number;
  alert?: boolean;
}

export interface SemanticMatch {
  rawString: string;
  mappedEntityId: string;
  confidence: number;
}

export interface SignalState {
  name: string;
  strength: number; // percentage
  status: 'active' | 'warning' | 'degraded';
}

export interface SHAPFeature {
  name: string;
  score: number;
  percentage: number;
}

export interface TokenContribution {
  token: string;
  weight: 'high-positive' | 'mid-positive' | 'neutral' | 'negative';
}

export interface PolicyCitation {
  id: string;
  label: string;
  matchPercentage: number;
}

export interface RegulatoryCitation {
  id: string;
  section: string;
  text: string;
  similarity: number;
  status: 'VALIDATED' | 'WARNING: ADVISORY_ONLY' | 'NON-COMPLIANT';
}

export interface SystemLog {
  id: string;
  time: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
}
