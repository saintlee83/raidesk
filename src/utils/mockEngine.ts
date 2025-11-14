import { OptionPlan, Critique, Decision, Scenario } from '../types';

/**
 * Mock engine to generate options based on scenario and answers
 */
export function generateMockOptions(
  scenario: Scenario,
  answers: Record<string, string>
): OptionPlan[] {
  const useCase = answers.q1 || '진단보조';
  const predicates = answers.q2 || '유사제품 A, 유사제품 B';
  
  return [
    {
      id: 'opt-1',
      label: '옵션 1: 신속 접근법',
      summary: `${useCase} 목적으로 ${predicates}를 참조한 신속 인허가 전략`,
      assumptions: [
        '기존 유사제품과 동등성 입증 가능',
        '임상 데이터 최소화 가능',
        '규제 기관의 우선심사 적용 가능',
      ],
      sources: [
        { citation: 'MFDS AI 의료기기 허가·심사 가이드라인 (2021)', url: 'https://www.mfds.go.kr' },
        { citation: 'FDA 510(k) 유사제품 선정 지침', url: 'https://www.fda.gov' },
      ],
      risks: [
        '동등성 입증 실패 시 추가 임상 필요',
        '유사제품 선정 부적절 시 심사 지연',
        '새로운 규제 요구사항 추가 가능성',
      ],
      metrics: [
        { name: '허가 소요 기간', target: '6-9개월' },
        { name: '임상시험 규모', target: '최소 50명' },
        { name: '비용', target: '5억원 이내' },
      ],
    },
    {
      id: 'opt-2',
      label: '옵션 2: 표준 접근법',
      summary: `${useCase}를 위한 표준 임상시험 기반 허가 전략`,
      assumptions: [
        '충분한 임상 데이터 확보 가능',
        '표준 심사 프로세스 준수',
        '예산 및 시간 여유 확보',
      ],
      sources: [
        { citation: 'MFDS 의료기기 임상시험 계획 승인 가이드라인', url: 'https://www.mfds.go.kr' },
        { citation: 'ISO 14155 임상시험 기준', url: 'https://www.iso.org' },
      ],
      risks: [
        '임상시험 기간 지연 가능성',
        '피험자 모집 어려움',
        '높은 비용 부담',
      ],
      metrics: [
        { name: '허가 소요 기간', target: '12-18개월' },
        { name: '임상시험 규모', target: '150-200명' },
        { name: '비용', target: '10-15억원' },
      ],
    },
    {
      id: 'opt-3',
      label: '옵션 3: 혁신 접근법',
      summary: `${useCase}를 위한 혁신의료기기 지정 활용 전략`,
      assumptions: [
        '혁신성 인정 기준 충족',
        '신속 심사 채널 활용 가능',
        '사후 관리 체계 구축 가능',
      ],
      sources: [
        { citation: 'MFDS 혁신의료기기 지정 및 우선심사 제도 안내서', url: 'https://www.mfds.go.kr' },
        { citation: 'FDA Breakthrough Devices Program 사례', url: 'https://www.fda.gov' },
      ],
      risks: [
        '혁신성 인정 불가 시 일반 심사로 전환',
        '사후 관리 의무 증가',
        '불확실한 심사 일정',
      ],
      metrics: [
        { name: '허가 소요 기간', target: '4-6개월' },
        { name: '임상시험 규모', target: '30-50명 (조건부)' },
        { name: '비용', target: '3-7억원' },
      ],
    },
  ];
}

/**
 * Mock engine to generate critiques for options
 */
export function generateMockCritiques(options: OptionPlan[]): Critique[] {
  return options.map((option, index) => {
    // Different scoring logic for each option
    let score: number;
    let pros: string[];
    let cons: string[];
    
    switch (option.id) {
      case 'opt-1':
        score = 75;
        pros = [
          '비용 대비 효율적',
          '단기간 내 시장 진입 가능',
          '검증된 유사제품 활용으로 리스크 감소',
        ];
        cons = [
          '유사제품 선정에 따른 불확실성',
          '추가 임상 요구 가능성',
        ];
        break;
      case 'opt-2':
        score = 85;
        pros = [
          '규제 리스크 최소화',
          '충분한 임상 근거 확보',
          '장기적으로 안정적인 전략',
        ];
        cons = [
          '높은 비용과 긴 개발 기간',
          '시장 진입 지연으로 인한 기회 손실',
        ];
        break;
      case 'opt-3':
        score = 80;
        pros = [
          '가장 빠른 시장 진입',
          '정부 지원 및 홍보 효과',
          '경쟁 우위 선점',
        ];
        cons = [
          '혁신성 인정 기준 충족의 불확실성',
          '사후 관리 부담 증가',
        ];
        break;
      default:
        score = 70;
        pros = ['일반적 장점'];
        cons = ['일반적 단점'];
    }
    
    return {
      optionId: option.id,
      pros,
      cons,
      score,
    };
  });
}

/**
 * Mock engine to converge critiques into a decision
 */
export function generateMockDecision(
  options: OptionPlan[],
  critiques: Critique[]
): Decision {
  // Find option with highest score
  const bestCritique = critiques.reduce((prev, current) => 
    current.score > prev.score ? current : prev
  );
  
  const bestOption = options.find(opt => opt.id === bestCritique.optionId)!;
  
  return {
    ...bestOption,
    plan: [
      '1단계: 유사제품 최종 선정 및 동등성 분석 완료 (2주)',
      '2단계: 임상시험 계획서 작성 및 IRB 승인 (4주)',
      '3단계: 임상시험 수행 및 데이터 수집 (3-4개월)',
      '4단계: 허가 신청 서류 준비 및 제출 (2주)',
      '5단계: 규제 기관 심사 대응 및 보완 (1-2개월)',
      '6단계: 최종 허가 취득 및 시장 출시 준비 (1개월)',
    ],
    gate: {
      status: 'PENDING',
    },
  };
}


