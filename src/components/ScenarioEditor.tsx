import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from './ui/Card';
import { Button } from './ui/Button';
import { Badge } from './ui/Badge';
import { Question, Stage } from '../types';
import { CheckCircle, XCircle, Play, Check } from 'lucide-react';

interface ScenarioEditorProps {
  yamlText: string;
  onYamlChange: (text: string) => void;
  answers: Record<string, string>;
  onAnswerChange: (questionId: string, value: string) => void;
  questions: Question[];
  onValidate: () => void;
  onExecute: () => void;
  error?: string;
  isValid: boolean;
  stage: Stage;
  autoAdvance: boolean;
  onAutoAdvanceChange: (value: boolean) => void;
}

export const ScenarioEditor: React.FC<ScenarioEditorProps> = ({
  yamlText,
  onYamlChange,
  answers,
  onAnswerChange,
  questions,
  onValidate,
  onExecute,
  error,
  isValid,
  stage,
  autoAdvance,
  onAutoAdvanceChange,
}) => {
  return (
    <div className="space-y-4">
      {/* YAML Editor */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg">시나리오 (YAML)</CardTitle>
            {isValid && <Badge variant="success"><CheckCircle className="w-3 h-3 mr-1" />검증됨</Badge>}
            {error && <Badge variant="destructive"><XCircle className="w-3 h-3 mr-1" />오류</Badge>}
          </div>
        </CardHeader>
        <CardContent>
          <textarea
            value={yamlText}
            onChange={(e) => onYamlChange(e.target.value)}
            className="w-full h-64 font-mono text-sm border rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="YAML 시나리오를 입력하세요..."
            aria-label="YAML 시나리오 입력"
            aria-describedby={error ? "yaml-error" : undefined}
          />
          
          {error && (
            <div id="yaml-error" className="mt-2 p-3 bg-destructive/10 border border-destructive rounded-md text-sm text-destructive">
              {error}
            </div>
          )}
          
          <div className="mt-3">
            <Button onClick={onValidate} variant="outline" size="sm">
              <Check className="w-4 h-4 mr-2" />
              검증
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Answer Form */}
      {questions.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">질문 답변</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {questions.map((q) => (
                <div key={q.id}>
                  <label htmlFor={q.id} className="block text-sm font-medium mb-2">
                    {q.text}
                  </label>
                  
                  {q.type === 'select' && q.choices ? (
                    <select
                      id={q.id}
                      value={answers[q.id] || ''}
                      onChange={(e) => onAnswerChange(q.id, e.target.value)}
                      className="w-full border rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-primary"
                    >
                      <option value="">선택하세요</option>
                      {q.choices.map((choice) => (
                        <option key={choice} value={choice}>
                          {choice}
                        </option>
                      ))}
                    </select>
                  ) : q.type === 'number' ? (
                    <input
                      id={q.id}
                      type="number"
                      value={answers[q.id] || ''}
                      onChange={(e) => onAnswerChange(q.id, e.target.value)}
                      className="w-full border rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  ) : (
                    <input
                      id={q.id}
                      type="text"
                      value={answers[q.id] || ''}
                      onChange={(e) => onAnswerChange(q.id, e.target.value)}
                      className="w-full border rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Controls */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Button
                onClick={onExecute}
                disabled={!isValid || stage !== 'idle'}
                size="lg"
              >
                <Play className="w-4 h-4 mr-2" />
                실행
              </Button>
              
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={autoAdvance}
                  onChange={(e) => onAutoAdvanceChange(e.target.checked)}
                  className="rounded"
                />
                Auto-Advance
              </label>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Warning */}
      <div className="text-xs text-muted-foreground p-3 bg-muted rounded-md">
        ⚠️ 민감정보 입력 금지: 이 도구는 클라이언트에서만 동작하며, 개인정보나 민감한 데이터를 입력하지 마세요.
      </div>
    </div>
  );
};


