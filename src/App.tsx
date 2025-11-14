import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Stepper } from './components/Stepper';
import { ScenarioEditor } from './components/ScenarioEditor';
import { ExecutionPanel } from './components/ExecutionPanel';
import { JournalPanel } from './components/JournalPanel';
import { ScenarioVisualization } from './components/ScenarioVisualization';
import { AppState, Stage } from './types';
import { parseYAML } from './utils/yaml';
import { enforceFields } from './utils/validation';
import { log, exportData } from './utils/journal';
import { saveState, loadState } from './utils/storage';
import { generateMockOptions, generateMockCritiques, generateMockDecision } from './utils/mockEngine';

const INITIAL_YAML = `scenario:
  id: ra_demo
  title: "AI SaMD 전략 브리핑"
  objectives:
    - "MFDS 대응"
    - "유사제품 2종 비교"
  metadata:
    domain: RA
    jurisdiction: KR
    effective_date: "2025-11-12"
    constraints:
      - "assumptions/sources/risks/metrics 필수"
  questions:
    - id: q1
      type: select
      text: "사용목적"
      choices: ["스크리닝", "진단보조", "치료보조"]
    - id: q2
      type: text
      text: "유사제품 2개"`;

const initialState: AppState = {
  yamlText: INITIAL_YAML,
  answers: {},
  parsed: {},
  stage: 'idle',
  options: [],
  critiques: [],
  decision: undefined,
  journal: [],
  error: undefined,
};

function App() {
  const [state, setState] = useState<AppState>(initialState);
  const [autoAdvance, setAutoAdvance] = useState(false);

  // Load state from localStorage on mount
  useEffect(() => {
    const loaded = loadState();
    if (loaded) {
      setState(loaded);
    }
  }, []);

  // Save state to localStorage whenever it changes
  useEffect(() => {
    saveState(state);
  }, [state]);

  // Auto-advance logic
  useEffect(() => {
    if (!autoAdvance) return;

    const timer = setTimeout(() => {
      if (state.stage === 'diverge' && state.options.length > 0) {
        handleCritique();
      } else if (state.stage === 'critique' && state.critiques.length > 0) {
        handleConverge();
      }
    }, 1000);

    return () => clearTimeout(timer);
  }, [state.stage, state.options, state.critiques, autoAdvance]);

  const handleYamlChange = (text: string) => {
    setState(prev => ({ ...prev, yamlText: text, error: undefined }));
  };

  const handleAnswerChange = (questionId: string, value: string) => {
    setState(prev => ({
      ...prev,
      answers: { ...prev.answers, [questionId]: value },
    }));
  };

  const handleValidate = () => {
    const result = parseYAML(state.yamlText);
    
    if (!result.success) {
      setState(prev => ({
        ...prev,
        error: result.error,
        parsed: {},
        journal: log(prev.journal, '검증 실패', result.error),
      }));
      return;
    }

    setState(prev => ({
      ...prev,
      error: undefined,
      parsed: { scenario: result.scenario },
      journal: log(prev.journal, '검증 성공', `시나리오: ${result.scenario?.title}`),
    }));
  };

  const handleExecute = () => {
    if (!state.parsed.scenario) {
      setState(prev => ({
        ...prev,
        error: '먼저 YAML을 검증하세요.',
      }));
      return;
    }

    // Transition to diverge
    setState(prev => ({
      ...prev,
      stage: 'diverge',
      journal: log(prev.journal, 'Diverge 시작', '옵션 생성 중...'),
    }));

    // Generate options
    setTimeout(() => {
      const options = generateMockOptions(state.parsed.scenario!, state.answers);
      
      // Validate guardrails
      const validationErrors: string[] = [];
      options.forEach(option => {
        const validation = enforceFields(option);
        if (!validation.ok) {
          validationErrors.push(`${option.label}: ${validation.missing.join(', ')} 누락`);
        }
      });

      if (validationErrors.length > 0) {
        setState(prev => ({
          ...prev,
          stage: 'idle',
          error: '가드레일 위반: ' + validationErrors.join('; '),
          journal: log(prev.journal, '가드레일 위반', validationErrors.join('; ')),
        }));
        return;
      }

      setState(prev => ({
        ...prev,
        options,
        journal: log(prev.journal, 'Diverge 완료', `${options.length}개 옵션 생성`),
      }));
    }, 500);
  };

  const handleCritique = () => {
    setState(prev => ({
      ...prev,
      stage: 'critique',
      journal: log(prev.journal, 'Critique 시작', '비판 생성 중...'),
    }));

    setTimeout(() => {
      const critiques = generateMockCritiques(state.options);
      setState(prev => ({
        ...prev,
        critiques,
        journal: log(prev.journal, 'Critique 완료', `${critiques.length}개 비판 생성`),
      }));
    }, 500);
  };

  const handleConverge = () => {
    setState(prev => ({
      ...prev,
      stage: 'converge',
      journal: log(prev.journal, 'Converge 시작', '최적 옵션 선택 중...'),
    }));

    setTimeout(() => {
      const decision = generateMockDecision(state.options, state.critiques);
      setState(prev => ({
        ...prev,
        stage: 'gate',
        decision,
        journal: log(prev.journal, 'Converge 완료', `선택: ${decision.label}`),
      }));
    }, 500);
  };

  const handleApprove = () => {
    if (!state.decision) return;

    setState(prev => ({
      ...prev,
      stage: 'done',
      decision: {
        ...prev.decision!,
        gate: { status: 'APPROVED' },
      },
      journal: log(prev.journal, 'HITL 승인', '프로세스 완료'),
    }));
  };

  const handleRevise = (note: string) => {
    if (!state.decision) return;

    setState(prev => ({
      ...prev,
      stage: 'idle',
      decision: {
        ...prev.decision!,
        gate: { status: 'REVISE', note },
      },
      journal: log(prev.journal, 'HITL 수정 요청', note),
    }));
  };

  const handleExport = () => {
    exportData(state.journal, state.decision);
    setState(prev => ({
      ...prev,
      journal: log(prev.journal, 'JSON 내보내기', '감사 기록 및 결정 내보내기 완료'),
    }));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <Stepper currentStage={state.stage} />
      
      <main className="container mx-auto px-4 py-6">
        <div className="grid lg:grid-cols-2 gap-6 mb-6">
          {/* Left Column: Scenario Editor */}
          <div>
            <ScenarioEditor
              yamlText={state.yamlText}
              onYamlChange={handleYamlChange}
              answers={state.answers}
              onAnswerChange={handleAnswerChange}
              questions={state.parsed.scenario?.questions || []}
              onValidate={handleValidate}
              onExecute={handleExecute}
              error={state.error}
              isValid={!!state.parsed.scenario && !state.error}
              stage={state.stage}
              autoAdvance={autoAdvance}
              onAutoAdvanceChange={setAutoAdvance}
            />
          </div>

          {/* Right Column: Execution Panel */}
          <div>
            <ExecutionPanel
              stage={state.stage}
              options={state.options}
              critiques={state.critiques}
              decision={state.decision}
              onApprove={handleApprove}
              onRevise={handleRevise}
            />
          </div>
        </div>

        {/* Visualization Panel */}
        <div className="mb-6">
          <ScenarioVisualization
            scenario={state.parsed.scenario}
            options={state.options}
            critiques={state.critiques}
            decision={state.decision}
          />
        </div>

        {/* Bottom: Journal */}
        <JournalPanel
          journal={state.journal}
          onExport={handleExport}
        />
      </main>

      <footer className="border-t bg-white py-4 mt-8">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          RAiDesk DACC MVP - 프론트엔드 전용 (로컬 스토리지 사용)
        </div>
      </footer>
    </div>
  );
}

export default App;

