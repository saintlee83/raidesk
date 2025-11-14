import { Scenario, OptionPlan, Critique, Decision } from '../types';

/**
 * Generate Mermaid flowchart for scenario structure
 */
export function generateScenarioFlowchart(scenario: Scenario): string {
  const nodes: string[] = ['flowchart TD'];
  
  // Start node
  nodes.push('  Start([시작]) --> Scenario');
  nodes.push(`  Scenario["📋 ${scenario.title}"]`);
  
  // Objectives
  nodes.push('  Scenario --> Objectives');
  nodes.push('  Objectives{{"🎯 목표"}}');
  scenario.objectives.forEach((obj, i) => {
    const objId = `Obj${i}`;
    nodes.push(`  Objectives --> ${objId}["${obj}"]`);
  });
  
  // Questions
  if (scenario.questions && scenario.questions.length > 0) {
    nodes.push('  Scenario --> Questions');
    nodes.push('  Questions{{"❓ 질문"}}');
    scenario.questions.forEach((q, i) => {
      const qId = `Q${i}`;
      nodes.push(`  Questions --> ${qId}["${q.text}"]`);
    });
  }
  
  // Metadata
  nodes.push('  Scenario --> Meta');
  nodes.push(`  Meta["📍 도메인: ${scenario.metadata.domain}<br/>관할: ${scenario.metadata.jurisdiction}"]`);
  
  // Style
  nodes.push('  style Start fill:#e3f2fd');
  nodes.push('  style Scenario fill:#fff3e0');
  nodes.push('  style Objectives fill:#f3e5f5');
  nodes.push('  style Questions fill:#e8f5e9');
  nodes.push('  style Meta fill:#fce4ec');
  
  return nodes.join('\n');
}

/**
 * Generate Mermaid flowchart for DACC process
 */
export function generateDACCFlowchart(): string {
  return `flowchart LR
    Start([시작]) --> Idle[Idle<br/>대기]
    Idle --> |실행| Diverge[Diverge<br/>옵션 생성]
    Diverge --> |검증| Guard{가드레일<br/>통과?}
    Guard --> |실패| Idle
    Guard --> |성공| Critique[Critique<br/>비판 분석]
    Critique --> Converge[Converge<br/>결정 수렴]
    Converge --> Gate[HITL Gate<br/>승인 대기]
    Gate --> |승인| Done([완료])
    Gate --> |수정요청| Idle
    
    style Start fill:#e3f2fd
    style Idle fill:#f5f5f5
    style Diverge fill:#fff3e0
    style Guard fill:#ffebee
    style Critique fill:#e8f5e9
    style Converge fill:#e1f5fe
    style Gate fill:#f3e5f5
    style Done fill:#c8e6c9`;
}

/**
 * Generate Mermaid pie chart for critique scores
 */
export function generateCritiqueChart(critiques: Critique[], options: OptionPlan[]): string {
  if (critiques.length === 0) return '';
  
  const lines = ['pie title "옵션 점수 분포"'];
  critiques.forEach((critique) => {
    const option = options.find(o => o.id === critique.optionId);
    const label = option?.label.split(':')[0] || critique.optionId;
    lines.push(`  "${label}" : ${critique.score}`);
  });
  
  return lines.join('\n');
}

/**
 * Generate Mermaid gantt chart for decision plan
 */
export function generatePlanGantt(decision: Decision): string {
  if (!decision.plan || decision.plan.length === 0) return '';
  
  const lines = [
    'gantt',
    '  title 실행 계획 타임라인',
    '  dateFormat YYYY-MM-DD',
    '  section 단계별 실행'
  ];
  
  const today = new Date();
  decision.plan.forEach((step, index) => {
    const stepName = step.replace(/\d+단계:\s*/, '').split('(')[0].trim();
    const duration = extractDuration(step);
    const startDate = new Date(today);
    startDate.setDate(today.getDate() + (index * 7));
    const endDate = new Date(startDate);
    endDate.setDate(startDate.getDate() + duration);
    
    const start = formatDate(startDate);
    const end = formatDate(endDate);
    
    lines.push(`  ${stepName} :${start}, ${end}`);
  });
  
  return lines.join('\n');
}

function extractDuration(step: string): number {
  // Extract duration from step text (e.g., "2주" -> 14 days, "3개월" -> 90 days)
  if (step.includes('주')) {
    const match = step.match(/(\d+)\s*주/);
    if (match) return parseInt(match[1]) * 7;
  }
  if (step.includes('개월')) {
    const match = step.match(/(\d+)\s*개월/);
    if (match) return parseInt(match[1]) * 30;
  }
  return 7; // default 1 week
}

function formatDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Generate summary statistics
 */
export function generateSummaryStats(scenario: Scenario, options: OptionPlan[], critiques: Critique[]) {
  return {
    objectives: scenario.objectives.length,
    questions: scenario.questions?.length || 0,
    options: options.length,
    avgScore: critiques.length > 0 
      ? Math.round(critiques.reduce((sum, c) => sum + c.score, 0) / critiques.length)
      : 0,
    totalSources: options.reduce((sum, opt) => sum + opt.sources.length, 0),
    totalRisks: options.reduce((sum, opt) => sum + opt.risks.length, 0),
    totalMetrics: options.reduce((sum, opt) => sum + opt.metrics.length, 0),
  };
}


