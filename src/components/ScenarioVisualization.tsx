import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from './ui/Card';
import { Tabs, TabsList, TabsTrigger, TabsContent } from './ui/Tabs';
import { MermaidDiagram } from './MermaidDiagram';
import { Badge } from './ui/Badge';
import { Scenario, OptionPlan, Critique, Decision } from '../types';
import {
  generateScenarioFlowchart,
  generateDACCFlowchart,
  generateCritiqueChart,
  generatePlanGantt,
  generateSummaryStats,
} from '../utils/visualization';
import { 
  BarChart3, 
  GitBranch, 
  PieChart, 
  Calendar,
  TrendingUp,
  Target,
  AlertTriangle,
  FileText,
} from 'lucide-react';

interface ScenarioVisualizationProps {
  scenario?: Scenario;
  options: OptionPlan[];
  critiques: Critique[];
  decision?: Decision;
}

export const ScenarioVisualization: React.FC<ScenarioVisualizationProps> = ({
  scenario,
  options,
  critiques,
  decision,
}) => {
  if (!scenario) {
    return (
      <Card>
        <CardContent className="pt-6">
          <div className="text-center text-muted-foreground py-12">
            시나리오를 검증하면 시각화가 표시됩니다.
          </div>
        </CardContent>
      </Card>
    );
  }

  const stats = generateSummaryStats(scenario, options, critiques);
  const scenarioChart = generateScenarioFlowchart(scenario);
  const daccChart = generateDACCFlowchart();
  const critiqueChart = critiques.length > 0 ? generateCritiqueChart(critiques, options) : '';
  const planChart = decision ? generatePlanGantt(decision) : '';

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <BarChart3 className="w-5 h-5" />
          시나리오 시각화
        </CardTitle>
      </CardHeader>
      <CardContent>
        {/* Summary Statistics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-blue-50 p-4 rounded-lg">
            <div className="flex items-center gap-2 text-blue-700 mb-1">
              <Target className="w-4 h-4" />
              <span className="text-xs font-medium">목표</span>
            </div>
            <div className="text-2xl font-bold text-blue-900">{stats.objectives}</div>
          </div>
          
          <div className="bg-green-50 p-4 rounded-lg">
            <div className="flex items-center gap-2 text-green-700 mb-1">
              <GitBranch className="w-4 h-4" />
              <span className="text-xs font-medium">옵션</span>
            </div>
            <div className="text-2xl font-bold text-green-900">{stats.options}</div>
          </div>
          
          <div className="bg-purple-50 p-4 rounded-lg">
            <div className="flex items-center gap-2 text-purple-700 mb-1">
              <TrendingUp className="w-4 h-4" />
              <span className="text-xs font-medium">평균 점수</span>
            </div>
            <div className="text-2xl font-bold text-purple-900">{stats.avgScore}</div>
          </div>
          
          <div className="bg-orange-50 p-4 rounded-lg">
            <div className="flex items-center gap-2 text-orange-700 mb-1">
              <AlertTriangle className="w-4 h-4" />
              <span className="text-xs font-medium">리스크</span>
            </div>
            <div className="text-2xl font-bold text-orange-900">{stats.totalRisks}</div>
          </div>
        </div>

        {/* Detailed Stats */}
        <div className="grid grid-cols-3 gap-4 mb-6 p-4 bg-muted rounded-lg">
          <div className="text-center">
            <div className="text-sm text-muted-foreground mb-1">질문</div>
            <div className="text-xl font-semibold">{stats.questions}</div>
          </div>
          <div className="text-center">
            <div className="text-sm text-muted-foreground mb-1">출처</div>
            <div className="text-xl font-semibold">{stats.totalSources}</div>
          </div>
          <div className="text-center">
            <div className="text-sm text-muted-foreground mb-1">지표</div>
            <div className="text-xl font-semibold">{stats.totalMetrics}</div>
          </div>
        </div>

        {/* Diagrams */}
        <Tabs defaultValue="scenario">
          <TabsList className="w-full grid grid-cols-4">
            <TabsTrigger value="scenario" className="flex items-center gap-1 text-xs">
              <FileText className="w-3 h-3" />
              <span className="hidden sm:inline">시나리오</span>
            </TabsTrigger>
            <TabsTrigger value="process" className="flex items-center gap-1 text-xs">
              <GitBranch className="w-3 h-3" />
              <span className="hidden sm:inline">프로세스</span>
            </TabsTrigger>
            {critiqueChart && (
              <TabsTrigger value="scores" className="flex items-center gap-1 text-xs">
                <PieChart className="w-3 h-3" />
                <span className="hidden sm:inline">점수</span>
              </TabsTrigger>
            )}
            {planChart && (
              <TabsTrigger value="timeline" className="flex items-center gap-1 text-xs">
                <Calendar className="w-3 h-3" />
                <span className="hidden sm:inline">일정</span>
              </TabsTrigger>
            )}
          </TabsList>

          <TabsContent value="scenario" className="mt-4">
            <div className="border rounded-lg p-4 bg-white">
              <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
                <FileText className="w-4 h-4" />
                시나리오 구조
              </h4>
              <MermaidDiagram chart={scenarioChart} />
            </div>
          </TabsContent>

          <TabsContent value="process" className="mt-4">
            <div className="border rounded-lg p-4 bg-white">
              <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
                <GitBranch className="w-4 h-4" />
                DACC 프로세스 흐름
              </h4>
              <MermaidDiagram chart={daccChart} />
            </div>
          </TabsContent>

          {critiqueChart && (
            <TabsContent value="scores" className="mt-4">
              <div className="border rounded-lg p-4 bg-white">
                <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
                  <PieChart className="w-4 h-4" />
                  옵션별 점수 분포
                </h4>
                <MermaidDiagram chart={critiqueChart} />
                
                {/* Score Details */}
                <div className="mt-4 space-y-2">
                  {critiques.map((critique) => {
                    const option = options.find(o => o.id === critique.optionId);
                    return (
                      <div key={critique.optionId} className="flex items-center justify-between p-2 bg-muted rounded">
                        <span className="text-sm font-medium">{option?.label}</span>
                        <Badge variant={critique.score >= 80 ? 'success' : critique.score >= 70 ? 'warning' : 'secondary'}>
                          {critique.score}점
                        </Badge>
                      </div>
                    );
                  })}
                </div>
              </div>
            </TabsContent>
          )}

          {planChart && (
            <TabsContent value="timeline" className="mt-4">
              <div className="border rounded-lg p-4 bg-white">
                <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  실행 계획 타임라인
                </h4>
                <MermaidDiagram chart={planChart} />
              </div>
            </TabsContent>
          )}
        </Tabs>

        {/* Metadata Info */}
        <div className="mt-6 p-4 bg-muted rounded-lg">
          <h4 className="text-sm font-semibold mb-2">시나리오 정보</h4>
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div>
              <span className="text-muted-foreground">도메인:</span>
              <span className="ml-2 font-medium">{scenario.metadata.domain}</span>
            </div>
            <div>
              <span className="text-muted-foreground">관할:</span>
              <span className="ml-2 font-medium">{scenario.metadata.jurisdiction}</span>
            </div>
            {scenario.metadata.effective_date && (
              <div>
                <span className="text-muted-foreground">기준일:</span>
                <span className="ml-2 font-medium">{scenario.metadata.effective_date}</span>
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};


