export type Severity = 'critical' | 'high' | 'medium' | 'low';
export type InvestigationStatus = 'open' | 'investigating' | 'resolved';

export interface SessionEvent {
  id: string;
  timestamp: string;
  offsetMs: number;
  type: 'navigation' | 'interaction' | 'network' | 'error';
  title: string;
  detail: string;
  target?: string;
  statusCode?: number;
  durationMs?: number;
}

export interface SessionRecord {
  id: string;
  anonymizedUser: string;
  browser: 'Chrome 131' | 'Firefox 133' | 'Safari 18' | 'Edge 131';
  os: 'Windows 11' | 'macOS 15' | 'Ubuntu 24.04';
  duration: string;
  pageUrl: string;
  eventCount: number;
  hasError: boolean;
  timestamp: string;
  relatedInvestigationId?: string;
  events: SessionEvent[];
  consoleErrors: Array<{
    timestamp: string;
    message: string;
    stack: string;
  }>;
  networkFailures: Array<{
    timestamp: string;
    method: string;
    url: string;
    status: number;
    durationMs: number;
  }>;
}

export interface AiHypothesis {
  id: string;
  title: string;
  confidence: 'Plausible' | 'Possible';
  summary: string;
  supportingEvidenceIds: string[];
}

export interface InvestigationNote {
  id: string;
  author: string;
  timestamp: string;
  content: string;
}

export interface Investigation {
  id: string;
  title: string;
  errorType: string;
  errorMessage: string;
  severity: Severity;
  status: InvestigationStatus;
  affectedSessions: number;
  firstSeen: string;
  lastSeen: string;
  assignee: string;
  pageUrl: string;
  browser: string;
  os: string;
  primarySessionId: string;
  relatedRecipeId?: string;
  timeline: SessionEvent[];
  hypotheses: AiHypothesis[];
  notes: InvestigationNote[];
}

export interface ErrorRecord {
  id: string;
  title: string;
  errorType: string;
  severity: Severity;
  occurrences: number;
  affectedSessions: number;
  firstSeen: string;
  lastSeen: string;
  status: InvestigationStatus;
  investigationId: string;
}

export interface ReproductionRecipe {
  id: string;
  title: string;
  investigationId: string;
  browser: string;
  environment: string;
  steps: string[];
  expectedResult: string;
  actualResult: string;
  playwrightCode: string;
}

export interface DashboardMetrics {
  projectName: string;
  totalSessions: number;
  totalErrors: number;
  activeInvestigations: number;
  errorRate: string;
  errorTrend: Array<{ day: string; errors: number; sessions: number }>;
  topAffectedPages: Array<{ path: string; errors: number; sessions: number }>;
}
