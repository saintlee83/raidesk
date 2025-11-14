import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from './ui/Card';
import { Tabs, TabsList, TabsTrigger, TabsContent } from './ui/Tabs';
import { Button } from './ui/Button';
import { Badge } from './ui/Badge';
import { OptionPlan, Critique, Decision, Stage } from '../types';
import { CheckCircle, XCircle, ExternalLink } from 'lucide-react';

interface ExecutionPanelProps {
  stage: Stage;
  options: OptionPlan[];
  critiques: Critique[];
  decision?: Decision;
  onApprove: () => void;
  onRevise: (note: string) => void;
}

export const ExecutionPanel: React.FC<ExecutionPanelProps> = ({
  stage,
  options,
  critiques,
  decision,
  onApprove,
  onRevise,
}) => {
  const [reviseNote, setReviseNote] = React.useState('');

  if (stage === 'idle') {
    return (
      <Card>
        <CardContent className="pt-6">
          <div className="text-center text-muted-foreground py-12">
            시나리오를 검증하고 실행 버튼을 클릭하세요.
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>실행 결과</CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="options">
          <TabsList className="w-full">
            <TabsTrigger value="options" className="flex-1">옵션</TabsTrigger>
            <TabsTrigger value="critique" className="flex-1">비판</TabsTrigger>
            <TabsTrigger value="decision" className="flex-1">결정</TabsTrigger>
          </TabsList>

          {/* Options Tab */}
          <TabsContent value="options">
            {options.length === 0 ? (
              <div className="text-center text-muted-foreground py-8">
                옵션을 생성 중...
              </div>
            ) : (
              <div className="space-y-4">
                {options.map((option) => (
                  <Card key={option.id}>
                    <CardHeader>
                      <CardTitle className="text-base">{option.label}</CardTitle>
                      <p className="text-sm text-muted-foreground">{option.summary}</p>
                    </CardHeader>
                    <CardContent>
                      {/* Assumptions */}
                      <div className="mb-4">
                        <h4 className="font-semibold text-sm mb-2">가정 (Assumptions)</h4>
                        <ul className="list-disc list-inside text-sm space-y-1">
                          {option.assumptions.map((a, i) => (
                            <li key={i}>{a}</li>
                          ))}
                        </ul>
                      </div>

                      {/* Sources */}
                      <div className="mb-4">
                        <h4 className="font-semibold text-sm mb-2">출처 (Sources)</h4>
                        <ul className="text-sm space-y-1">
                          {option.sources.map((s, i) => (
                            <li key={i} className="flex items-start gap-2">
                              <ExternalLink className="w-3 h-3 mt-1 flex-shrink-0" />
                              <span>
                                {s.citation}
                                {s.url && (
                                  <a href={s.url} target="_blank" rel="noopener noreferrer" className="text-primary ml-1 hover:underline">
                                    [링크]
                                  </a>
                                )}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Risks */}
                      <div className="mb-4">
                        <h4 className="font-semibold text-sm mb-2">리스크 (Risks)</h4>
                        <ul className="list-disc list-inside text-sm space-y-1">
                          {option.risks.map((r, i) => (
                            <li key={i}>{r}</li>
                          ))}
                        </ul>
                      </div>

                      {/* Metrics */}
                      <div>
                        <h4 className="font-semibold text-sm mb-2">지표 (Metrics)</h4>
                        <div className="space-y-2">
                          {option.metrics.map((m, i) => (
                            <div key={i} className="flex justify-between text-sm">
                              <span className="font-medium">{m.name}:</span>
                              <span>{m.target}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          {/* Critique Tab */}
          <TabsContent value="critique">
            {critiques.length === 0 ? (
              <div className="text-center text-muted-foreground py-8">
                비판을 생성 중...
              </div>
            ) : (
              <div className="space-y-4">
                {critiques.map((critique) => {
                  const option = options.find(o => o.id === critique.optionId);
                  return (
                    <Card key={critique.optionId}>
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <CardTitle className="text-base">{option?.label}</CardTitle>
                          <Badge variant={critique.score >= 80 ? 'success' : critique.score >= 70 ? 'warning' : 'secondary'}>
                            점수: {critique.score}
                          </Badge>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="grid md:grid-cols-2 gap-4">
                          <div>
                            <h4 className="font-semibold text-sm mb-2 flex items-center gap-2">
                              <CheckCircle className="w-4 h-4 text-green-500" />
                              장점 (Pros)
                            </h4>
                            <ul className="list-disc list-inside text-sm space-y-1">
                              {critique.pros.map((p, i) => (
                                <li key={i}>{p}</li>
                              ))}
                            </ul>
                          </div>
                          <div>
                            <h4 className="font-semibold text-sm mb-2 flex items-center gap-2">
                              <XCircle className="w-4 h-4 text-red-500" />
                              단점 (Cons)
                            </h4>
                            <ul className="list-disc list-inside text-sm space-y-1">
                              {critique.cons.map((c, i) => (
                                <li key={i}>{c}</li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            )}
          </TabsContent>

          {/* Decision Tab */}
          <TabsContent value="decision">
            {!decision ? (
              <div className="text-center text-muted-foreground py-8">
                결정을 수렴 중...
              </div>
            ) : (
              <div className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">{decision.label}</CardTitle>
                    <p className="text-sm text-muted-foreground">{decision.summary}</p>
                  </CardHeader>
                  <CardContent>
                    {/* Execution Plan */}
                    <div className="mb-4">
                      <h4 className="font-semibold text-sm mb-2">실행 계획 (Plan)</h4>
                      <ol className="list-decimal list-inside text-sm space-y-2">
                        {decision.plan.map((step, i) => (
                          <li key={i}>{step}</li>
                        ))}
                      </ol>
                    </div>

                    {/* Sources Summary */}
                    <div className="mb-4">
                      <h4 className="font-semibold text-sm mb-2">주요 출처</h4>
                      <ul className="text-sm space-y-1">
                        {decision.sources.slice(0, 3).map((s, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <ExternalLink className="w-3 h-3 mt-1 flex-shrink-0" />
                            <span>{s.citation}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Metrics Summary */}
                    <div className="mb-4">
                      <h4 className="font-semibold text-sm mb-2">목표 지표</h4>
                      <div className="space-y-2">
                        {decision.metrics.map((m, i) => (
                          <div key={i} className="flex justify-between text-sm">
                            <span className="font-medium">{m.name}:</span>
                            <span>{m.target}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* HITL Gate */}
                    {decision.gate.status === 'PENDING' && (
                      <div className="mt-6 pt-6 border-t">
                        <h4 className="font-semibold mb-3">HITL 승인</h4>
                        <div className="space-y-3">
                          <Button onClick={onApprove} variant="primary" className="w-full">
                            <CheckCircle className="w-4 h-4 mr-2" />
                            승인
                          </Button>
                          
                          <div className="space-y-2">
                            <textarea
                              value={reviseNote}
                              onChange={(e) => setReviseNote(e.target.value)}
                              placeholder="수정 요청 사유..."
                              className="w-full border rounded-md p-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                              rows={3}
                            />
                            <Button 
                              onClick={() => onRevise(reviseNote)} 
                              variant="destructive" 
                              className="w-full"
                              disabled={!reviseNote.trim()}
                            >
                              <XCircle className="w-4 h-4 mr-2" />
                              수정 요청
                            </Button>
                          </div>
                        </div>
                      </div>
                    )}

                    {decision.gate.status === 'APPROVED' && (
                      <div className="mt-6 pt-6 border-t">
                        <Badge variant="success" className="text-base px-4 py-2">
                          <CheckCircle className="w-4 h-4 mr-2" />
                          승인됨
                        </Badge>
                      </div>
                    )}

                    {decision.gate.status === 'REVISE' && decision.gate.note && (
                      <div className="mt-6 pt-6 border-t">
                        <Badge variant="destructive" className="text-base px-4 py-2 mb-2">
                          <XCircle className="w-4 h-4 mr-2" />
                          수정 요청됨
                        </Badge>
                        <p className="text-sm text-muted-foreground mt-2">{decision.gate.note}</p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
};


