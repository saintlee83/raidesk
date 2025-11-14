// Stage types for the state machine
export type Stage = 'idle' | 'diverge' | 'critique' | 'converge' | 'gate' | 'done';

// Question types
export type QuestionType = 'text' | 'select' | 'number';

export interface Question {
  id: string;
  type: QuestionType;
  text: string;
  choices?: string[];
}

// Scenario structure
export interface ScenarioMetadata {
  domain: string;
  jurisdiction: string;
  effective_date?: string;
  constraints?: string[];
}

export interface Scenario {
  id: string;
  title: string;
  objectives: string[];
  metadata: ScenarioMetadata;
  questions: Question[];
}

// Options/Plans
export interface Source {
  citation: string;
  url?: string;
}

export interface Metric {
  name: string;
  target: string;
}

export interface OptionPlan {
  id: string;
  label: string;
  summary: string;
  assumptions: string[];
  sources: Source[];
  risks: string[];
  metrics: Metric[];
}

// Critique
export interface Critique {
  optionId: string;
  pros: string[];
  cons: string[];
  score: number;
}

// Decision and HITL Gate
export type GateStatus = 'PENDING' | 'APPROVED' | 'REVISE';

export interface Gate {
  status: GateStatus;
  note?: string;
}

export interface Decision extends OptionPlan {
  plan: string[];
  gate: Gate;
}

// Journal/Audit Log
export interface JournalItem {
  ts: string;
  title: string;
  detail?: string;
}

// Application State
export interface AppState {
  yamlText: string;
  answers: Record<string, string>;
  parsed: {
    scenario?: Scenario;
  };
  stage: Stage;
  options: OptionPlan[];
  critiques: Critique[];
  decision?: Decision;
  journal: JournalItem[];
  error?: string;
}

// YAML Root Structure
export interface YAMLRoot {
  scenario: Scenario;
}

// Validation Result
export interface ValidationResult {
  ok: boolean;
  missing: string[];
}


